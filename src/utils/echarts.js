// src/utils/echarts.js
import * as echarts from "echarts/core";

import { TooltipComponent, GridComponent, LegendComponent, TitleComponent } from "echarts/components";
import { BarChart } from "echarts/charts";
import { SVGRenderer } from "echarts/renderers";

echarts.use([TooltipComponent, GridComponent, LegendComponent, TitleComponent, BarChart, SVGRenderer]);

export default echarts;
