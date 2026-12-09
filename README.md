# DataTable examples

DataTable prototypes in an app shell, built with Grommet and the HPE theme. The first example compares ways to signal that a row is clickable. It supports the exploration in [grommet/hpe-design-system#6770](https://github.com/grommet/hpe-design-system/issues/6770).

Live: https://cillianhpe.github.io/DataTableInteractivity/

All data is mock data. This is an exploration, not design system guidance.

## Run locally

```
npm install
npm run dev
```

## Add an example

1. Create a page component under `src/examples/<name>/`.
2. Add it to `exampleGroups` in `src/examples/index.js` with a `path`, `label` and `component`.

The side navigation and routes are generated from that list.
