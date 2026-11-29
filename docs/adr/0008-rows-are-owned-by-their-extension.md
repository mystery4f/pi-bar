# ADR-0008 — Each extension owns its own rows; the bar only narrows what it is given

## Context

Installing pi-lens next to pi-bar puts two extensions above and below the editor. pi-lens
mounts a widget with `ctx.ui.setWidget("pi-lens", …)`; pi-bar installs a three-row footer
underneath it. Measured against pi-lens 4.5.3's own logs, that widget re-rendered 3046 times
over six days and changed height 78 times; at 69 columns it grows from 2 rows to 10.

pi-bar cannot mount, hide, measure or redraw that widget: pi exposes no API to read another
extension's widget (`ExtensionUIContext` has `setWidget` and nothing to read it back), a
hard-coded `setWidget("pi-lens", undefined)` races with pi-lens remounting on the next turn,
and the row count above the bar is not pi-bar's to promise. So the question is not how to make
the widget smaller but who is responsible for the rows it occupies.

## Decision

Each extension owns the rows it renders.

- pi-bar owns its three rows and nothing above them. It never calls `setWidget`, never reads
  `tui.children`, and never promises a total height for the screen.
- An extension that wants fewer rows reduces its own footprint by its own configuration. For
  pi-lens that is `~/.pi-lens/config.json` with `widget.visible: false`: the widget is not
  mounted, and the summary continues to arrive through `pi-lens-issues` and `pi-lens-lsp`.
- What crosses the boundary is a status string. pi-bar narrows it — `statuses.labels` replaces
  a long key, a key whose words the value already repeats is dropped, `statuses.hide_values`
  removes a value that only means "nothing to report" — and stops there. Detail stays
  on-demand, in the producing extension's own commands (`/lens-widget-toggle`,
  `lens_diagnostics`).

## Rejected options

- **pi-bar hides the widget by key** (`setWidget("pi-lens", undefined)`) — hard-codes another
  package's key, loses on the next remount, and silently breaks when that key changes.
- **pi-bar measures the rendered tree** (`tui.children`) and compensates — not a public API,
  and a compensation that has to guess is worse than a fixed contract.
- **pi-bar renders a fourth row for the summary** — breaks the three-row contract in
  `docs/scope.md` and moves the instability rather than removing it.
- **pi-bar reads `~/.pi-lens/logs/*.jsonl`** — a second process's private format, written
  without notification, changing with its version.

## Consequences

The bar's own contract stays testable in isolation: three rows at every width, `setWidget`
never called, a status shown once. A user who wants the detail back turns the widget on for the
session with `/lens-widget-toggle`, and pi-bar neither knows nor cares — the rows above the bar
change, the three below do not.

The cost is that pi-bar cannot guarantee the total chrome height; a golden capture in
`test/golden/` records what it does guarantee, at 120 and 200 columns.
