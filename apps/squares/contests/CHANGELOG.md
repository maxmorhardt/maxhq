# Changelog

## [2.11.6](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.5...squares-contests/2.11.6) (2027-01-02)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.3.3 ([#349](https://github.com/maxmorhardt/maxhq/issues/349)) ([bc4f32a](https://github.com/maxmorhardt/maxhq/commit/bc4f32aba0bfa1343a9a50e2a61ada9fdc1d94a7))

## [2.11.5](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.4...squares-contests/2.11.5) (2026-12-30)


### Bug Fixes

* **deps:** update module github.com/gin-gonic/gin to v1.13.0 ([#342](https://github.com/maxmorhardt/maxhq/issues/342)) ([30d26f9](https://github.com/maxmorhardt/maxhq/commit/30d26f906cd3f82bd4ba58f3e28ad3a2a51a5575))
* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.3.2 ([#318](https://github.com/maxmorhardt/maxhq/issues/318)) ([c517d45](https://github.com/maxmorhardt/maxhq/commit/c517d45b40cff54997dccd09900f58cd6f3eb2e2))

## [2.11.4](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.3...squares-contests/2.11.4) (2026-12-17)


### Bug Fixes

* **deps:** update all non-major dependencies ([#293](https://github.com/maxmorhardt/maxhq/issues/293)) ([6f9935b](https://github.com/maxmorhardt/maxhq/commit/6f9935bb941361a8a3942f484a894798b2bccb48))
* **deps:** update go ([#301](https://github.com/maxmorhardt/maxhq/issues/301)) ([20a2dc3](https://github.com/maxmorhardt/maxhq/commit/20a2dc35c24ea2593a84c4713ffb812cc0280c8c))
* **deps:** update module github.com/go-openapi/swag/yamlutils to v0.27.1 [security] ([#303](https://github.com/maxmorhardt/maxhq/issues/303)) ([b74d66d](https://github.com/maxmorhardt/maxhq/commit/b74d66ddfee425f238e957450adab683c1ff0f11))
* **deps:** update module golang.org/x/net to v0.64.0 [security] ([#300](https://github.com/maxmorhardt/maxhq/issues/300)) ([885eddb](https://github.com/maxmorhardt/maxhq/commit/885eddbf4314e7745f82e553e4dbfb0b70d818dc))

## [2.11.3](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.2...squares-contests/2.11.3) (2026-11-28)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.3.1 ([#287](https://github.com/maxmorhardt/maxhq/issues/287)) ([36ad00c](https://github.com/maxmorhardt/maxhq/commit/36ad00c360f641b833e90652a0570d464fb3455d))

## [2.11.2](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.1...squares-contests/2.11.2) (2026-11-28)


### Bug Fixes

* **deps:** update all non-major dependencies ([#276](https://github.com/maxmorhardt/maxhq/issues/276)) ([898ce82](https://github.com/maxmorhardt/maxhq/commit/898ce821581159fce70b515cb8c4abf1b8e34e4c))

## [2.11.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.11.0...squares-contests/2.11.1) (2026-11-17)


### Bug Fixes

* **squares:** open finished contests from the invite link and quiet the recap email ([#265](https://github.com/maxmorhardt/maxhq/issues/265)) ([8690d27](https://github.com/maxmorhardt/maxhq/commit/8690d275b9474868548022868e3aa8ca66c2d7eb))

## [2.11.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.10.2...squares-contests/2.11.0) (2026-11-16)


### Features

* **squares:** show weekly stats on the landing page ([#262](https://github.com/maxmorhardt/maxhq/issues/262)) ([df420b4](https://github.com/maxmorhardt/maxhq/commit/df420b4f17e4877351aaf90fbb6d4c91b00b7137))

## [2.10.2](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.10.1...squares-contests/2.10.2) (2026-11-15)


### Bug Fixes

* **squares-contests:** send email through the shared mail client ([#259](https://github.com/maxmorhardt/maxhq/issues/259)) ([f4178fa](https://github.com/maxmorhardt/maxhq/commit/f4178fa14d9ef8c12515ce5b5178f5ff1fea25e0))

## [2.10.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.10.0...squares-contests/2.10.1) (2026-11-15)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.3.0 ([#257](https://github.com/maxmorhardt/maxhq/issues/257)) ([49690e4](https://github.com/maxmorhardt/maxhq/commit/49690e4bccf77381652b098326d2d4da1e215cb0))
* **squares-contests:** redesign the recap and contact emails light-first ([#258](https://github.com/maxmorhardt/maxhq/issues/258)) ([c639ec5](https://github.com/maxmorhardt/maxhq/commit/c639ec54a57e10a1b525bcb13379fe93d840c334))

## [2.10.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.9.4...squares-contests/2.10.0) (2026-11-15)


### Features

* **squares-contests:** email every player a recap when a contest finishes ([#247](https://github.com/maxmorhardt/maxhq/issues/247)) ([841deda](https://github.com/maxmorhardt/maxhq/commit/841dedaf9752b1708521d1be7b92d71e454c7be2))


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.5 ([#249](https://github.com/maxmorhardt/maxhq/issues/249)) ([de6d8af](https://github.com/maxmorhardt/maxhq/commit/de6d8af0c37264f23b7e151f2490f4ec332e95cc))
* **squares-contests:** join with ON CONFLICT DO NOTHING so reused invite links don't log errors ([#248](https://github.com/maxmorhardt/maxhq/issues/248)) ([09a1d0c](https://github.com/maxmorhardt/maxhq/commit/09a1d0ccacb1589e8fa6652ca00966b30557be02))

## [2.9.4](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.9.3...squares-contests/2.9.4) (2026-11-15)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.4 ([#238](https://github.com/maxmorhardt/maxhq/issues/238)) ([eb9945b](https://github.com/maxmorhardt/maxhq/commit/eb9945b835dc7a4754d6a22335a7f3ec2ac2c55e))
* **deps:** update module go.opentelemetry.io/otel/trace to v1.47.0 [security] ([#242](https://github.com/maxmorhardt/maxhq/issues/242)) ([24e422a](https://github.com/maxmorhardt/maxhq/commit/24e422ab46b6eec45a0f46d9691405ce5622c069))

## [2.9.3](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.9.2...squares-contests/2.9.3) (2026-11-11)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.3 ([#233](https://github.com/maxmorhardt/maxhq/issues/233)) ([2b181a9](https://github.com/maxmorhardt/maxhq/commit/2b181a9e753746200321f055333e9a04a37a0ed6))
* **deps:** update module golang.org/x/crypto to v0.59.0 [security] ([#236](https://github.com/maxmorhardt/maxhq/issues/236)) ([f884829](https://github.com/maxmorhardt/maxhq/commit/f884829222ce0406fbb1210f5f080684bdf48543))

## [2.9.2](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.9.1...squares-contests/2.9.2) (2026-11-06)


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.2 ([#224](https://github.com/maxmorhardt/maxhq/issues/224)) ([a8b5cc7](https://github.com/maxmorhardt/maxhq/commit/a8b5cc72f1e47243ee546fba20727c826fa7b971))

## [2.9.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.9.0...squares-contests/2.9.1) (2026-11-06)


### Bug Fixes

* **libs:** drop the participant event names and snapshot key ([#222](https://github.com/maxmorhardt/maxhq/issues/222)) ([d774e54](https://github.com/maxmorhardt/maxhq/commit/d774e544631d050a51ccb2bebcd563a6ed5ee9ed))

## [2.9.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.8.1...squares-contests/2.9.0) (2026-11-06)


### Features

* **squares-contests:** send player events and the players snapshot key ([#219](https://github.com/maxmorhardt/maxhq/issues/219)) ([534a7e6](https://github.com/maxmorhardt/maxhq/commit/534a7e633bfcc8c77e00f26df77ea8717e1a4de3))


### Bug Fixes

* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.1 ([#221](https://github.com/maxmorhardt/maxhq/issues/221)) ([a1dcfdf](https://github.com/maxmorhardt/maxhq/commit/a1dcfdfddb9ea0d5bcc8d188129b6ecf8de50269))

## [2.8.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.8.0...squares-contests/2.8.1) (2026-11-06)


### Bug Fixes

* **deps:** update module github.com/klauspost/compress to v1.20.2 [security] ([#214](https://github.com/maxmorhardt/maxhq/issues/214)) ([5464a81](https://github.com/maxmorhardt/maxhq/commit/5464a8104eeac32cafae85ef782166ddb48f435a))
* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.2.0 ([#218](https://github.com/maxmorhardt/maxhq/issues/218)) ([ec8f1e6](https://github.com/maxmorhardt/maxhq/commit/ec8f1e6741c43771704e77162379fb73643c6f6b))

## [2.8.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.7.0...squares-contests/2.8.0) (2026-11-06)


### Features

* **squares:** add player events and tighten player controls ([#213](https://github.com/maxmorhardt/maxhq/issues/213)) ([482caaa](https://github.com/maxmorhardt/maxhq/commit/482caaa53a1b23b5fa2baa58f946a0a1b5c6fb7c))


### Bug Fixes

* **deps:** update all non-major dependencies ([#210](https://github.com/maxmorhardt/maxhq/issues/210)) ([e220497](https://github.com/maxmorhardt/maxhq/commit/e2204972b458a16e4c9d60c7633d154285ff973f))
* **deps:** update module github.com/maxmorhardt/maxhq/libs/go to v1.1.0 ([#212](https://github.com/maxmorhardt/maxhq/issues/212)) ([5c765b1](https://github.com/maxmorhardt/maxhq/commit/5c765b1eb22a85d8deebabd110ed6eb939c5899d))

## [2.7.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.6.0...squares-contests/2.7.0) (2026-11-05)


### Features

* **squares-contests:** rework contest players around one invite link ([#208](https://github.com/maxmorhardt/maxhq/issues/208)) ([dbed7d5](https://github.com/maxmorhardt/maxhq/commit/dbed7d5dd38262850cb87c372b83ee5b99db5d06))

## [2.6.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.5.2...squares-contests/2.6.0) (2026-11-03)


### Features

* **repo:** give each squares service its own go module ([#200](https://github.com/maxmorhardt/maxhq/issues/200)) ([a9e10a2](https://github.com/maxmorhardt/maxhq/commit/a9e10a221037c1a9be68ef3b947d96ac256cc5d0))

## [2.5.2](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.5.1...squares-contests/2.5.2) (2026-11-01)


### Bug Fixes

* **squares:** count only real sign-ups and read only the primary ([#190](https://github.com/maxmorhardt/maxhq/issues/190)) ([1f09e20](https://github.com/maxmorhardt/maxhq/commit/1f09e209441d8410b82c38f91bbc6ae89f4b9f05))

## [2.5.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.5.0...squares-contests/2.5.1) (2026-11-01)


### Bug Fixes

* **squares:** stop the participants dialog crash and fix the [#182](https://github.com/maxmorhardt/maxhq/issues/182) review findings ([#188](https://github.com/maxmorhardt/maxhq/issues/188)) ([8184bd5](https://github.com/maxmorhardt/maxhq/commit/8184bd54d0a36978924f3f2818bf104a75a59b90))

## [2.5.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.4.0...squares-contests/2.5.0) (2026-11-01)


### Features

* **squares-contests:** hide player emails and full names, cap contests, add security headers ([#182](https://github.com/maxmorhardt/maxhq/issues/182)) ([acda671](https://github.com/maxmorhardt/maxhq/commit/acda671095db819712ce0e2982e00cc28befec90))

## [2.4.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.3.0...squares-contests/2.4.0) (2026-10-31)


### Features

* add microsoft sign-in, faro monitoring, and request tracing ([#180](https://github.com/maxmorhardt/maxhq/issues/180)) ([baf42fb](https://github.com/maxmorhardt/maxhq/commit/baf42fbe41c04a978eed50f3b5bd0bd879234b62))

## [2.3.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.2.0...squares-contests/2.3.0) (2026-10-30)


### Features

* stream contests first, refuse finished ones, and label halftime in lists ([#176](https://github.com/maxmorhardt/maxhq/issues/176)) ([d866d94](https://github.com/maxmorhardt/maxhq/commit/d866d94366a02c1a93df33672009ba5cc82d18e2))

## [2.2.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.1.0...squares-contests/2.2.0) (2026-10-30)


### Features

* show halftime, read finished contests once, and brighten skeletons ([#172](https://github.com/maxmorhardt/maxhq/issues/172)) ([a8ab74e](https://github.com/maxmorhardt/maxhq/commit/a8ab74eaeca60d84595aecea498de306d85e1ad4))

## [2.1.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.5...squares-contests/2.1.0) (2026-10-29)


### Features

* handle canceled games, pay quarters at the break, and add a Cloudflare tunnel ([#159](https://github.com/maxmorhardt/maxhq/issues/159)) ([21afac5](https://github.com/maxmorhardt/maxhq/commit/21afac59d555c8f81a1f2fee6c5e7f95ed31f5ca))

## [2.0.5](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.4...squares-contests/2.0.5) (2026-10-25)


### Bug Fixes

* **squares-contests:** free a removed player's squares before kickoff ([#149](https://github.com/maxmorhardt/maxhq/issues/149)) ([16d556b](https://github.com/maxmorhardt/maxhq/commit/16d556b09782625fa90baad9c694af5efb7d3053))

## [2.0.4](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.3...squares-contests/2.0.4) (2026-10-25)


### Bug Fixes

* **squares:** mobile ui fixes and read replica resilience ([#131](https://github.com/maxmorhardt/maxhq/issues/131)) ([e2fd303](https://github.com/maxmorhardt/maxhq/commit/e2fd3039f7144d8e02201c49e5e7b24f45face41))

## [2.0.3](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.2...squares-contests/2.0.3) (2026-10-24)


### Bug Fixes

* **squares:** quarter results, contest locks, quieter gorm logs, and 60s scrapes ([#127](https://github.com/maxmorhardt/maxhq/issues/127)) ([0b2b607](https://github.com/maxmorhardt/maxhq/commit/0b2b6073cd2a47ef47249808999b86337ff2eca0))

## [2.0.2](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.1...squares-contests/2.0.2) (2026-10-23)


### Bug Fixes

* **squares:** board labels, live quarter results, realtime gaps, and a contests restructure ([#126](https://github.com/maxmorhardt/maxhq/issues/126)) ([66bee00](https://github.com/maxmorhardt/maxhq/commit/66bee000e8cbeef801ddaaeecee92ce9ac93f158))

## [2.0.1](https://github.com/maxmorhardt/maxhq/compare/squares-contests/2.0.0...squares-contests/2.0.1) (2026-10-22)


### Bug Fixes

* move go libs and tidy code ([#120](https://github.com/maxmorhardt/maxhq/issues/120)) ([50d5227](https://github.com/maxmorhardt/maxhq/commit/50d52270b54442348e1e36e55ce988ce2c0e83d6))

## [2.0.0](https://github.com/maxmorhardt/maxhq/compare/squares-contests/1.0.0...squares-contests/2.0.0) (2026-10-21)


### ⚠ BREAKING CHANGES

* **squares:** live games only, season-wide game sync, and a redesigned web app ([#110](https://github.com/maxmorhardt/maxhq/issues/110))

### Features

* **squares:** live games only, season-wide game sync, and a redesigned web app ([#110](https://github.com/maxmorhardt/maxhq/issues/110)) ([10f6b81](https://github.com/maxmorhardt/maxhq/commit/10f6b814e27532f47022709ddc2a16e3117c5e58))
* **squares:** season calendar, locked full boards, join page, and the CodeQL email fix ([#112](https://github.com/maxmorhardt/maxhq/issues/112)) ([fc2d1e9](https://github.com/maxmorhardt/maxhq/commit/fc2d1e9e3af663fd5abffb2d4635279126dcb304))
* **squares:** typed contest events and a rebuilt web data layer ([#107](https://github.com/maxmorhardt/maxhq/issues/107)) ([2369a65](https://github.com/maxmorhardt/maxhq/commit/2369a65319eecf766c0480b8595f3e678aea0635))
