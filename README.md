# InfiniVox standard catalog

This repository is the canonical home for InfiniVox's maintained `std:`
reference content: voxels, prefabs, items, structures, AI, fields, regions,
rulesets, renderers, spawners and their visual sources. It is a content
deliverable, not engine code.

`infinivox-core` consumes a checked-in, read-only snapshot of this repository at
`vendor/infinivox-std/`, identified by the upstream release tag/commit and a
content digest. Core never fetches this repository during builds or tests; the
snapshot is refreshed deliberately by an explicit sync commit.

## Layout

Content artifacts live in the category directories (`ai/`, `fields/`, `items/`,
`prefabs/`, `regions/`, `renderers/`, `rules/`, `spawners/`, `structures/`,
`voxels/`). The live catalog keeps one maintained `0.1.0` definition per
artifact. A file name is a label, not an identity: the descriptor's `namespace`,
`name` and `version` are authoritative. The canonical file is named without a
version suffix (for example `voxels/basalt.json`). Renderer artifacts keep their
review `.js` source next to the canonical `.json`.

World-specific glue (game, rules, fields, regions and generator) lives with its
world, not here. Do not add world-local glue or test-only synthetic content.

## Releases and consumption

A release is a git tag such as `v0.1.0`. Consumers pin the tag, commit and a
SHA-256 digest of the tracked tree; refreshing a consumer snapshot is a
deliberate commit and changes no artifact refs or lockfiles unless the content
itself changed.

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE-POLYFORM-NONCOMMERCIAL).
