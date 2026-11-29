# Glossary

One term per concept. Use these words in code, config, docs and issues.

## Bar

The three rows pi renders at the bottom of the terminal, installed as one footer
component through `ctx.ui.setFooter`. Its height is fixed: a row that would render
empty is dropped, never padded.

_Avoid_: statusbar, status line, footer bar, powerline.

## Row

One of the bar's three lines, each with its own job: the **working row** (model, turn,
activity), the **place row** (folder, session, git), the **report row** (statuses,
context, tokens, providers). Code comments call them line 1–3.

_Avoid_: line (in prose), band, strip.

## Segment

The smallest rendered unit of the bar: one coloured block with a foreground, a
background and rendered text. Segments are built in code, never declared in config.

_Avoid_: item, widget, chip, block, cell.

## Snapshot

Everything the bar knows at render time: active model, thinking level, context usage,
working directory, git state, extension statuses, activity state. Built once per
render, read by every segment, never mutated by segments.

_Avoid_: state, context object, model.

## Status

A string another extension publishes with `ctx.ui.setStatus(key, text)`. pi-bar renders
statuses; it never produces them. A status is the only channel between extensions, so
it carries a summary, not a table.

_Avoid_: badge, notification, message.

## Status key

The string an extension passes to `setStatus`. The bar shows the key only when the value
does not already repeat it, replaces it when `statuses.labels` names a shorter one, and
drops the whole status when its value is listed in `statuses.hide_values`.

_Avoid_: id, name, channel.

## Collapse

Replacing a segment's text with its `collapsed` text, or emptying it, when the bar does
not fit the terminal width.

_Avoid_: shrink, truncate, wrap, overflow.

## Collapse rank

The integer `collapse` a segment carries. **A lower rank gives up space first**, so a
rank of 0 is the first thing lost on a narrow terminal and the highest rank is what
survives. A segment with no `collapse` never collapses.

_Avoid_: collapse order, priority, weight, level.
