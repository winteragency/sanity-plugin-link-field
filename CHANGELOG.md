<!-- markdownlint-disable --><!-- textlint-disable -->

# 📓 Changelog

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v2.1.0...v3.0.0) (2026-12-12)

### ⚠ BREAKING CHANGES

* the `sanity` peer range is now `^6.28.0 || ^7`. Sanity 6.28.0 is the
  first release whose lazy entry exports both components. Studios on v5, or on v6 before
  6.28, need to stay on 2.x or upgrade Sanity.

### Features

* support Sanity Studio v7 ([#59](https://github.com/winteragency/sanity-plugin-link-field/issues/59)) ([54a8851](https://github.com/winteragency/sanity-plugin-link-field/commit/54a8851e986c84ac50a840e3ba1d65ba8aa168c0))

### Bug Fixes

* keep the URL of links pasted into Portable Text ([#58](https://github.com/winteragency/sanity-plugin-link-field/issues/58)) ([c0c7e4b](https://github.com/winteragency/sanity-plugin-link-field/commit/c0c7e4b9256b592d2f033a1c176764883776217f))
* use compiled schema types for field-level linkableSchemaTypes ([#60](https://github.com/winteragency/sanity-plugin-link-field/issues/60)) ([219f040](https://github.com/winteragency/sanity-plugin-link-field/commit/219f040027d3c0ac96383eb3200648cfedcd3a92))

## [2.1.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v2.0.0...v2.1.0) (2026-09-15)

### Features

* allow changing the schema type name registered by the plugin ([#49](https://github.com/winteragency/sanity-plugin-link-field/issues/49)) ([e46122a](https://github.com/winteragency/sanity-plugin-link-field/commit/e46122ae7a8698bc0172055cc94b3d6cc374d63f))
* control the advanced fields and new tab toggle per link field ([#51](https://github.com/winteragency/sanity-plugin-link-field/issues/51)) ([c120f7d](https://github.com/winteragency/sanity-plugin-link-field/commit/c120f7da3db2be5976d5deb128612df2478e4033))

## [2.0.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.7.0...v2.0.0) (2026-08-20)

### ⚠ BREAKING CHANGES

* the plugin now requires React 19 and styled-components 6.

@sanity/ui v4 imports react/compiler-runtime, which React 18 does not export,
and peer-requires styled-components ^6.1. Bundling it therefore raises the
plugin's own floors. Sanity Studio v3 and v4 are dropped with them, since both
run on React 18; v5 and v6 both require React 19.2 and are unaffected.

Studios still on @sanity/ui v3, which is every release before sanity@6.9.2,
keep working. The plugin resolves its own v4 copy alongside the Studio's v3,
and @sanity/ui shares theme, layer and portal context across copies by design.
That collapses to a single shared copy on sanity@6.9.2 and later.

Co-authored-by: Claude Opus 5 <noreply@anthropic.com>

### Bug Fixes

* support @sanity/ui v4, restoring builds on current Sanity Studio ([#48](https://github.com/winteragency/sanity-plugin-link-field/issues/48)) ([0d55709](https://github.com/winteragency/sanity-plugin-link-field/commit/0d557099b18d86732e121261bfb39b86366efcac)), closes [#46](https://github.com/winteragency/sanity-plugin-link-field/issues/46)

## [1.7.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.6.0...v1.7.0) (2026-07-28)

Huge thanks to [@frodeste](https://github.com/frodeste) for the work behind the last couple of releases: Sanity Studio v6 support, additional link types and per-field configuration options, and a range of stability and bug fixes.

### Features

* add additional link types, ability to disable built-in link types, and per-field config options ([#35](https://github.com/winteragency/sanity-plugin-link-field/issues/35)) ([e1a636e](https://github.com/winteragency/sanity-plugin-link-field/commit/e1a636e5db9abaabc61ba6182f8606db0d0327b9))
* add requireText option to require a link label ([#45](https://github.com/winteragency/sanity-plugin-link-field/issues/45)) ([d2ea7ca](https://github.com/winteragency/sanity-plugin-link-field/commit/d2ea7cac6d9df6d94563579b0dda003fa4e357c4))

### Bug Fixes

* prevent stale references and type desync when switching link type ([#41](https://github.com/winteragency/sanity-plugin-link-field/issues/41)) ([b0183f4](https://github.com/winteragency/sanity-plugin-link-field/commit/b0183f46d3dadaad8d2b3a93177a59f291537f7d))

## [1.6.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.5.1...v1.6.0) (2026-07-28)

### Features

* add Sanity Studio v6 support ([#40](https://github.com/winteragency/sanity-plugin-link-field/issues/40)) ([cf86c16](https://github.com/winteragency/sanity-plugin-link-field/commit/cf86c16461d18c620e196cd48ee7c3c0e2c4e1ec))

## [1.5.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.5.0...v1.5.1) (2026-03-03)

### Bug Fixes

* typegen crashes ([#36](https://github.com/winteragency/sanity-plugin-link-field/issues/36)) ([29a449b](https://github.com/winteragency/sanity-plugin-link-field/commit/29a449b975eab6c75f4099f83cf7e8043919cca8))

## [1.5.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.4.2...v1.5.0) (2026-02-27)

### Features

* add Sanity 5 support and migrate to ESM ([fb9fb30](https://github.com/winteragency/sanity-plugin-link-field/commit/fb9fb303ab0c31afc26c65a718d483c4412f5084))

## [1.4.2](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.4.1...v1.4.2) (2025-09-29)

### Bug Fixes

- memoize input components ([#27](https://github.com/winteragency/sanity-plugin-link-field/issues/27)) ([0d3f7bc](https://github.com/winteragency/sanity-plugin-link-field/commit/0d3f7bc57cd1a6a0ba55acae48c2340528be3f10))

## [1.4.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.4.0...v1.4.1) (2025-08-11)

### Bug Fixes

- update peer dependency to support Sanity v4 ([#29](https://github.com/winteragency/sanity-plugin-link-field/issues/29)) ([7542e1b](https://github.com/winteragency/sanity-plugin-link-field/commit/7542e1babef8ad55685acffb0c9d5a74c7c4863b))

## [1.4.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.3.2...v1.4.0) (2025-01-27)

### Features

- added preview and icon fields ([#23](https://github.com/winteragency/sanity-plugin-link-field/issues/23)) ([7591560](https://github.com/winteragency/sanity-plugin-link-field/commit/759156035b0e773bdacfe72bad0885e097362d44))

## [1.3.2](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.3.1...v1.3.2) (2024-06-07)

### Reverts

- Revert "fix: set default type to "internal" if it's somehow missing (#10)" (#16) ([43d4cc0](https://github.com/winteragency/sanity-plugin-link-field/commit/43d4cc0ee647c1fea8843386761a220a920ff0f6)), closes [#10](https://github.com/winteragency/sanity-plugin-link-field/issues/10) [#16](https://github.com/winteragency/sanity-plugin-link-field/issues/16)

## [1.3.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.3.0...v1.3.1) (2024-06-07)

### Bug Fixes

- allow initiating plugin with no options object ([#15](https://github.com/winteragency/sanity-plugin-link-field/issues/15)) ([ad969ff](https://github.com/winteragency/sanity-plugin-link-field/commit/ad969ff9e7d836ae328055248748d2b8e93024d2))

## [1.3.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.2.2...v1.3.0) (2024-06-04)

### Features

- allow hrefResolver to return UrlObject instead of string ([cdc90d9](https://github.com/winteragency/sanity-plugin-link-field/commit/cdc90d98022f15f09eb6b65ead0040573d07d255))

## [1.2.2](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.2.1...v1.2.2) (2024-06-04)

### Bug Fixes

- regression from 1.2.1 when internal links cannot be resolved ([2e0b0eb](https://github.com/winteragency/sanity-plugin-link-field/commit/2e0b0eb39ab6d52465d0d77df153f72537346156))

## [1.2.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.2.0...v1.2.1) (2024-06-04)

### Bug Fixes

- avoid double leading slashes in default href resolver ([b9fa67a](https://github.com/winteragency/sanity-plugin-link-field/commit/b9fa67ac94c587eac141c0a5e784d8792e2b6040))
- correct dependencies in package.json to avoid 3rd party code in bundle (=smaller Studio bundle) ([b87f200](https://github.com/winteragency/sanity-plugin-link-field/commit/b87f200b7b4512b6431caac0f8f00518fcf0e42d))
- properly include URL parameters and anchors for internal links ([7707a13](https://github.com/winteragency/sanity-plugin-link-field/commit/7707a135290896ffe5d06c5a198c55051f4db24a))

## [1.2.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.1.3...v1.2.0) (2024-05-31)

### Features

- allow passing filter options to the reference field, and add the option to use weak references ([2d441a7](https://github.com/winteragency/sanity-plugin-link-field/commit/2d441a7f9fcb0fd053407f242d5ed2b58813629a))

## [1.1.3](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.1.2...v1.1.3) (2024-05-06)

### Bug Fixes

- set default type to "internal" if it's somehow missing ([#10](https://github.com/winteragency/sanity-plugin-link-field/issues/10)) ([4f9ec69](https://github.com/winteragency/sanity-plugin-link-field/commit/4f9ec698d309447e99586dc887824ae0e488e601))

## [1.1.2](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.1.1...v1.1.2) (2024-05-06)

### Bug Fixes

- don't crash when interacting with empty link field ([#9](https://github.com/winteragency/sanity-plugin-link-field/issues/9)) ([cca4a6f](https://github.com/winteragency/sanity-plugin-link-field/commit/cca4a6f534ed5dd67089e27bc70970da8424af25))

## [1.1.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.1.0...v1.1.1) (2024-04-22)

### Bug Fixes

- adjust types throughout and add missing ones ([09cadb4](https://github.com/winteragency/sanity-plugin-link-field/commit/09cadb4c31d19f4b8d7e97e47fe6f0be53b7d1d7))
- don't crash when there's no type selected ([#6](https://github.com/winteragency/sanity-plugin-link-field/issues/6)) ([7b15fe8](https://github.com/winteragency/sanity-plugin-link-field/commit/7b15fe805d9e6dbfc3351ffc8773ae50c2681989))

## [1.1.0](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.0.1...v1.1.0) (2024-04-19)

### Features

- add option to include a "text" field for the link ([#4](https://github.com/winteragency/sanity-plugin-link-field/issues/4)) ([568df92](https://github.com/winteragency/sanity-plugin-link-field/commit/568df927779cadc67f8ed58360da755ecf2bfd26))

### Bug Fixes

- make input field as wide as its parent ([#3](https://github.com/winteragency/sanity-plugin-link-field/issues/3)) ([ce90410](https://github.com/winteragency/sanity-plugin-link-field/commit/ce90410cafcd89229189bda6a1797dfc9b832a58))
- **types:** ensure `blank` property is not available on `PhoneLink` and `EmailLink` interfaces ([2eb09f6](https://github.com/winteragency/sanity-plugin-link-field/commit/2eb09f64c422cf45cbfa7acde080dc0788dab1a0))

## [1.0.1](https://github.com/winteragency/sanity-plugin-link-field/compare/v1.0.0...v1.0.1) (2024-04-17)

### Bug Fixes

- show loading spinner while fetching custom link type options ([f9d30f2](https://github.com/winteragency/sanity-plugin-link-field/commit/f9d30f26166dba90f62a5b305264ae1280eec67f))

## 1.0.0 (2024-04-17)

### Features

- initial version ([d6b855d](https://github.com/winteragency/sanity-plugin-link-field/commit/d6b855dca442e0cb142d145fc436c281b2c9abdc))
