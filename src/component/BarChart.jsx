import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function BarChart({ unitAlerts }) {
  const data = {
    labels: unitAlerts.map((u) => u.unit),
    datasets: [
      {
        label: "In Process",
        data: unitAlerts.map((u) => u.inProcess),
        backgroundColor: "#c4b5fd",
        borderRadius: 3,
      },
      {
        label: "Unacknowledged",
        data: unitAlerts.map((u) => u.unacknowledged),
        backgroundColor: "#818cf8",
        borderRadius: 3,
      },
      {
        label: "On Watch",
        data: unitAlerts.map((u) => u.onWatch),
        backgroundColor: "#3730a3",
        borderRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { font: { size: 11 }, boxWidth: 12, padding: 16 },
      },
    },
    scales: {
      x: { stacked: false, grid: { display: false } },
      y: { stacked: false, grid: { color: "#f1f5f9" }, ticks: { stepSize: 4 } },
    },
  };

  return (
    <div className="h-64">
      <Bar data={data} options={options} />
    </div>
  );
}
