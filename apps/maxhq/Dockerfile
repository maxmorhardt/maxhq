FROM nginx:1.31.10-alpine@sha256:7fc0fb4af7bf006aeb31aea88069976060f8f0a0a86b667126742cc17f4e31ae

LABEL io.maxhq.image.source="https://github.com/maxmorhardt/maxhq"
LABEL io.maxhq.image.description="maxhq - Personal portfolio web application"
LABEL io.maxhq.image.vendor="Max Morhardt"
LABEL io.maxhq.image.licenses="Apache-2.0"

RUN apk upgrade --no-cache

ENV NODE_ENV="production"

WORKDIR /usr/share/nginx/html

COPY --chown=nginx:nginx dist/client/ .
COPY --chown=nginx:nginx nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=nginx:nginx security-headers.conf /etc/nginx/snippets/security-headers.conf

USER nginx

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
