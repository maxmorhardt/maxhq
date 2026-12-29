"""Brings a whole cluster, or one of its nodes, to the state its inventory entry describes."""

import logging
from collections.abc import Callable
from contextlib import AbstractContextManager
from pathlib import Path

from lib import kubeconfig
from lib.inventory import Cluster, Node, Role
from lib.k3s_config import API_PORT, KUBECONFIG_PATH, Tailnet
from lib.node import BootstrapError, NodeBootstrap, NodeReset, read_tailnet
from lib.remote import Remote
from lib.settings import ClusterSecrets

Connect = Callable[[Node], AbstractContextManager[Remote]]

COREDNS_KUBECTL = "sudo k3s kubectl -n kube-system"
COREDNS_ROUTING = '{"spec":{"trafficDistribution":"PreferSameNode"}}'

log = logging.getLogger(__name__)


class ClusterBootstrap:
    def __init__(self, cluster: Cluster, connect: Connect, output_dir: Path):
        self.cluster = cluster
        self._connect = connect
        self._output_dir = output_dir

    def up(self, secrets: ClusterSecrets, only: str | None = None) -> Path:
        nodes = [self.cluster.node(only)] if only else self.cluster.join_order()
        join_url = None
        for node in nodes:
            with self._connect(node) as remote:
                if node.role == Role.INIT:
                    tailnet = NodeBootstrap(self.cluster, node, remote, secrets).run()
                    join_url = tailnet.api_url
                    continue
                join_url = join_url or self._init_tailnet().api_url
                NodeBootstrap(self.cluster, node, remote, secrets, join_url).run()
        if self.cluster.coredns_per_node:
            self.spread_coredns()
        return self.fetch_kubeconfig()

    def spread_coredns(self) -> None:
        replicas = len(self.cluster.nodes)
        with self._connect(self.cluster.init_node) as remote:
            remote.run(f"{COREDNS_KUBECTL} wait --for=create deployment/coredns service/kube-dns --timeout=120s")
            remote.run(f"{COREDNS_KUBECTL} scale deployment/coredns --replicas={replicas}")
            remote.run(f"{COREDNS_KUBECTL} patch service kube-dns --type merge -p '{COREDNS_ROUTING}'")
        log.info("coredns for %s set to %d replicas, one per node", self.cluster.name, replicas)

    def reset(self, name: str) -> None:
        node = self.cluster.node(name)
        with self._connect(node) as remote:
            NodeReset(node, remote).run()

    def fetch_kubeconfig(self) -> Path:
        init = self.cluster.init_node
        with self._connect(init) as remote:
            raw = remote.read(KUBECONFIG_PATH)
            tailnet = read_tailnet(remote)
        if raw is None or tailnet is None:
            raise BootstrapError(f"{init.name}: no kubeconfig yet; run `up {self.cluster.name}` first")

        path = self._output_dir / self.cluster.name / "kubeconfig"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(kubeconfig.rewrite(raw, self.cluster.name, f"https://{tailnet.dns_name}:{API_PORT}"))
        path.chmod(0o600)
        log.info("kubeconfig for %s saved to %s", self.cluster.name, path)
        return path

    def _init_tailnet(self) -> Tailnet:
        init = self.cluster.init_node
        with self._connect(init) as remote:
            tailnet = read_tailnet(remote)
        if tailnet is None:
            raise BootstrapError(f"{init.name} is not on the tailnet yet; run `up {self.cluster.name}` first")
        return tailnet
