import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function BarChart({ stats }) {

  const data = {
    labels: [
      "Doctors",
      "Patients",
      "Appointments"
    ],
    datasets: [
      {
        label: "Hospital Statistics",
        data: [
          stats.doctors,
          stats.patients,
          stats.appointments
        ]
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    }
  };

  return <Bar data={data} options={options} />;
}

export default BarChart;