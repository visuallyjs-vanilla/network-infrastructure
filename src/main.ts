import '@visuallyjs/browser-ui/css/visuallyjs.css';
import './network-infrastructure.css';
import { createDiagram, attachDiagramPalette, ControlsComponent, VanillaInspector, isEdge, PieChart, BarChart } from '@visuallyjs/browser-ui';
import { diagramOptions } from './options';
import CATALOG from '../catalog.json';
const root = document.querySelector<HTMLElement>('#app')!;
root.innerHTML = '<div class="vjs-network-infrastructure"><div class="vjs-ni-left-sidebar"><h3>Palette</h3><div id="palette" class="vjs-ni-palette-section"></div><h3>Properties</h3><div id="inspector" class="vjs-ni-inspector"></div></div><div class="vjs-ni-diagram-container"><div id="canvas" style="position:absolute;inset:0"></div><div id="controls" class="vjs-ni-controls"></div></div><div class="vjs-ni-sidebar"><div class="vjs-ni-chart-section"><h3>Resource Metrics</h3><div class="vjs-ni-chart-card"><h4>Monthly Spend</h4><div id="total" style="position:absolute;right:.5rem;top:.5rem;font-size:27px"></div><div id="spend" style="height:300px"></div></div><div class="vjs-ni-chart-card"><h4>Instance Types</h4><div id="instances" style="height:300px"></div></div></div></div></div>';
const diagram = createDiagram(document.querySelector<HTMLElement>('#canvas')!, diagramOptions as any);
attachDiagramPalette(diagram, document.querySelector<HTMLElement>('#palette')!, { showLabels: true, iconSize: { width: 40, height: 40 }, dragSize: { width: 80, height: 80 } });
new ControlsComponent(document.querySelector<HTMLElement>('#controls')!, diagram.$ui);
const inspector = new VanillaInspector({ ui: diagram.$ui, container: document.querySelector<HTMLElement>('#inspector')!, emptyTemplate: '<div class="vjs-ni-inspector-empty">Select a node/group to inspect its properties.</div>', templateResolver: obj => isEdge(obj) ? '<label>Label<input type="text" vjs-att="label"/></label><label>Line style<vjs-edge-type vjs-att="lineStyle"/></label><label>Line color<vjs-color vjs-att="color"/></label><label>Details<textarea rows="5" vjs-att="details"/></label>' : '<label>Label<input type="text" vjs-att="label"/></label><div class="vjs-inspector-type">Type: ' + obj.type + '</div><label>Fill color<vjs-color vjs-att="fill"/></label><label>Outline color<vjs-color vjs-att="outline"/></label><label>Details<textarea rows="5" vjs-att="details"/></label>' });
inspector.reset(false);
new PieChart(document.querySelector<HTMLElement>('#spend')!, { dataSource: diagram.model, colorGenerator: { generate: point => CATALOG[point.data.id].color }, labelFont: { size: 12 }, dataLabels: true, series: [{ type: 'summing-collation', categoryField: 'type', sumField: 'monthlyPrice' }] } as any);
new BarChart(document.querySelector<HTMLElement>('#instances')!, { dataSource: diagram.model, categoryAxis: { font: { size: 12 } }, dataLabels: true, series: [{ type: 'collation', valueField: 'type', color: '#445566' }] } as any);
const update = () => { const total = [...diagram.model.getNodes(), ...diagram.model.getGroups()].reduce((sum, n) => sum + n.data.monthlyPrice, 0); document.querySelector('#total')!.textContent = '$' + total.toFixed(2); };
for (const event of ['dataLoadEnd', 'node:added', 'node:removed', 'node:updated', 'group:added', 'group:removed', 'group:updated', 'undo', 'redo'])
    diagram.model.bind(event, update);
diagram.load({ url: '/dataset.json' });
