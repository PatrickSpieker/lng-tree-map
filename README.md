# Tree Map

An interactive treemap visualization built with [Apache ECharts](https://echarts.apache.org/) and Vite. The current dataset shows global LNG (liquefied natural gas) exports for 2024, in million tonnes, grouped by region.

![Tree Map screenshot](docs/screenshot.png)

## Stack

- TypeScript (strict, ES2022)
- Vite 6
- ECharts 6 (`treemap` series)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

The dev server runs on the default Vite port (http://localhost:5173).

## Project layout

```
.
├── index.html        # mounts #chart and loads src/main.ts
├── public/
│   └── data.json     # tree data, served as /data.json
└── src/
    ├── main.ts       # fetches data and renders the treemap
    └── types.ts      # TreeNode type
```

## Data format

`public/data.json` contains a recursive tree. Internal nodes have `children`; leaf nodes have a numeric `value`. ECharts sums leaf values up the tree automatically.

```ts
interface TreeNode {
  name: string;
  value?: number;
  children?: TreeNode[];
}
```

To visualize a different dataset, replace `public/data.json` with any tree matching this shape.
