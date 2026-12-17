# AGENTS.md

## What this repository is

This repository is the canonical home of InfiniVox's maintained `std:`
reference catalog: reusable voxels, prefabs, items, structures, AI, fields,
regions, rulesets, renderers, spawners and visual sources.

It is a **content deliverable, not engine code**. The engine, contracts and
authoring tooling live in `infinivox-core`. Core consumes a checked-in,
read-only snapshot of this repository at `vendor/infinivox-std/`, pinned by tag,
commit and content digest; core never fetches this repository during builds or
tests.

## Authoritative references

Read the owning contract before inventing or changing artifact shape:

- `../infinivox-core/docs/FORMATS.md` — canonical JSON, refs, hashes and
  manifest/lockfile format.
- `../infinivox-core/docs/AUTHORING.md` — authoring CLI (`validate`, `lock`,
  `check`), projects and trust rules.
- `../infinivox-core/docs/AUTHORING_GUIDANCE.md` and
  `../infinivox-core/docs/authoring/` — the SDK-owned task router, universal
  workflow and one-page playbooks.
- `../infinivox-core/docs/VOXEL_API.md`, `CORE_TRAITS.md`, `API_CONTRACT.md`,
  `CONTENT_LOADING.md` and `SHARED_STATE.md` — engine contracts content names.
- `../infinivox-core/docs/STD_VOXELS.md`, `STD_ENTITIES.md`,
  `STD_WORLDGEN.md`, `RENDERER_BUNDLES.md`, `ASSETS.md` — current catalog
  values, decisions and conventions.
- `README.md` here — repository layout and release model.

Do not duplicate contract rules into individual artifacts or add a second format
in this repository. If a needed schema or field is not in the core contracts,
stop and raise it rather than encoding an ad-hoc shape.

## Task router

Authoring guidance is an SDK-owned deliverable in the sibling core checkout
(`../infinivox-core/docs/authoring/`; it moves to `infinivox-sdk` when that
repository splits). Start with `../infinivox-core/docs/authoring/workflow.md`,
then load only the one playbook for the task:

- Lane A grid voxels: `../infinivox-core/docs/authoring/playbooks/voxels-lane-a.md`
- Lane B shells/entity-voxels/structures: `../infinivox-core/docs/authoring/playbooks/lane-b-structures.md`
- Regions/worldgen: `../infinivox-core/docs/authoring/playbooks/worldgen-regions.md`
- Prefabs/entities: `../infinivox-core/docs/authoring/playbooks/prefabs-entities.md`
- Renderers/bodies/anchors/animation: `../infinivox-core/docs/authoring/playbooks/renderers-anchors-animation.md`
- Items/rules/AI: `../infinivox-core/docs/authoring/playbooks/items-rules-ai.md`

When a playbook is not enough, use
`../infinivox-core/docs/authoring/contracts.md` and then the named owning
contract section. The architecture and extraction boundary are recorded in
`../infinivox-core/docs/AUTHORING_GUIDANCE.md`; the preview harness still comes
from a core checkout and is a recorded gap.

## Content rules

- Keep one maintained `0.1.0` definition per canonical artifact. A filename is a
  label, not an identity: `namespace`, `name` and `version` are authoritative.
  Canonical files are named without a version suffix (for example
  `voxels/basalt.json`).
- Only reusable `std` content belongs here. World-local glue (game, rules,
  fields, regions, generator) and test-only synthetic content stay with the
  world or test that needs them.
- Use the `std` namespace unless a namespace split is explicitly agreed.
  References use versioned refs such as `std:wolf@0.1.0`.
- Lane A voxels are data-only `voxel_def`-style declarations; Lane B voxels and
  entity-voxels compose existing `core:` traits plus prefabs. A Lane A template
  may vary its presentation per cell with deterministic weighted detail variants
  (`variants`/`weightBps`, see `../infinivox-core/docs/VOXEL_API.md` §3.4); this
  remains presentation-only with no per-cell renderer call. Do not turn a
  content need into a new engine trait or runtime module.
- Follow closed core catalogs: surface profiles, hook slots, mesh modes and
  built-in `core:` schemas are engine-owned. Prefer composition and existing
  values over new vocabulary.
- Preserve canonical low-cardinality state and fixed-size layouts: no timestamps,
  spawn ticks or variable-length shared state. See the owning contracts.
- Renderer JSON embeds its `source`; adjacent `.js` files are review copies and
  must stay consistent with the JSON. Renderers are untrusted client code and
  must obey `RENDERER_BUNDLES.md` sandbox rules.
- Keep JSON valid and keys in canonical sorted order, matching the formatting
  style already used in each category. Do not embed hashes by hand unless the
  artifact format requires a pinned existing artifact; compute pins through the
  authoring tooling.

## Validate changes

There is no local build system. Validate against the core authoring tool from a
sibling `infinivox-core` checkout:

```sh
cd ../infinivox-core
cargo run -q -p iv-author -- validate \
  --content ../infinivox-std \
  --root <changed-or-dependent-ref> --root ...
```

`validate` canonicalizes input, resolves the closure, rejects missing refs and
duplicate identities, checks unpinned refs and renderer pins, and runs the
host validation compose with the built-in `core:` schema identities. Validate
every changed artifact and a root closure that includes it (or the relevant
world closure). Do not try to validate only by grepping; descriptor identity and
closure checks are not directory-local rules.

## Releases and core sync

1. Commit the content change in this repository.
2. Create a release tag `vMAJOR.MINOR.PATCH` pointing at that commit. Sync reads
   the committed tag with `git archive`, so uncommitted edits are ignored.
3. In `../infinivox-core`, refresh the snapshot:

   ```sh
   ./scripts/sync-infinivox-std.sh --tag vX.Y.Z
   ```

   This replaces `vendor/infinivox-std/` and rewrites
   `vendor/infinivox-std.pin.json` with the tag, commit and tree digest.
4. If content identity changed, update affected lockfiles, fixtures, hashes and
   docs in core through their owning workflows, then run `./scripts/ci.sh` in
   core.

Never edit `vendor/infinivox-std/` in core directly. Avoid moving or reusing an
already-published tag; prefer a new version and tag. During local pre-release
work, moving `v0.1.0` can work if coordinated, but core's pin, recorded
commit/digest and any affected locks/goldens must be refreshed in the same
change.

## Hygiene

- Keep changes small and single-purpose; do not reformat unrelated artifacts.
- Do not add binaries, generated build output, caches or secrets.
- Do not copy engine docs or world content into this repository.
- After changing files, run `git status` and `git diff --check`; ensure only the
  intended content and review sources changed.
