import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DonutChart({ distribution }) {
  const data = {
    labels: ["Open", "In Process", "Acknowledged", "On Watch"],
    datasets: [
      {
        data: [
          distribution.open,
          distribution.inProcess,
          distribution.acknowledged,
          distribution.onWatch,
        ],
        backgroundColor: ["#3730a3", "#c4b5fd", "#818cf8", "#e0e7ff"],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: {
        position: "right",
        labels: { font: { size: 11 }, boxWidth: 12, padding: 12 },
      },
    },
  };

  return (
    <div className="h-64">
      <Doughnut data={data} options={options} />
    </div>
  );
}
