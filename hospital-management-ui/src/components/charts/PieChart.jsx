import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function PieChart({ stats }) {

  const data = {
    labels: [
      "Confirmed",
      "Pending",
      "Cancelled"
    ],
    datasets: [
      {
        data: [
          stats.confirmed,
          stats.pending,
          stats.cancelled
        ]
      }
    ]
  };

  return <Pie data={data} />;
}

export default PieChart;