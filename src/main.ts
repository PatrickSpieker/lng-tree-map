import * as echarts from 'echarts';
import type { TreeNode } from './types';

const data: TreeNode = await fetch('/data.json').then((r) => r.json());

const container = document.getElementById('chart');
if (!container) throw new Error('#chart not found');

const chart = echarts.init(container);

chart.setOption({
  title: { text: data.name, left: 'center', top: 10 },
  tooltip: {
    formatter: (info: { name: string; value: number }) =>
      `<b>${info.name}</b>: ${info.value.toLocaleString()}`,
  },
  series: [
    {
      type: 'treemap',
      data: [data],
      roam: false,
      breadcrumb: { show: true, top: 'bottom' },
      label: { show: true, formatter: '{b}' },
      upperLabel: { show: true, height: 24 },
      levels: [
        { itemStyle: { borderColor: '#fff', borderWidth: 2, gapWidth: 2 } },
        { itemStyle: { borderColor: '#fff', borderWidth: 1, gapWidth: 1 } },
        { colorSaturation: [0.35, 0.6], itemStyle: { borderWidth: 1 } },
      ],
    },
  ],
});

window.addEventListener('resize', () => chart.resize());
