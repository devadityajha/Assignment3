import StatCard from "./StatCard";
import BarChart from "./BarChart";
import DonutChart from "./DonutChart";

export default function Dashboard({ report }) {
  if (!report) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <p>Select a report from the left panel</p>
      </div>
    );
  }

  const { data, title, subtitle } = report;

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg md:text-xl font-bold text-gray-800">
            {title}
          </h1>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 shadow-sm w-fit">
          <span className="text-base">📅</span> Last 7 Days
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <StatCard icon="🔔" value={data.openAlerts} label="Open Alerts" />
        <StatCard
          icon="✅"
          value={data.closingRate}
          unit="%"
          label="Closing Rate %"
        />
        <StatCard
          icon="🕐"
          value={data.oldestAlert}
          unit="Days"
          label="Oldest Unacknowledged Alert"
        />
      </div>

      {/* Summary Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {[
          { label: "Number of Open Alerts", value: data.openAlerts },
          { label: "Closing Rate %", value: `${data.closingRate}%` },
          {
            label: "Oldest Unacknowledged Alert",
            value: `${data.oldestAlert} Days`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border border-gray-100 rounded-lg px-4 py-2 text-center shadow-sm"
          >
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="text-sm font-bold text-gray-700 mt-0.5">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Best Unit Operations with Latest Number of Alerts
          </h3>
          <BarChart unitAlerts={data.unitAlerts} />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Alert Rates Distribution
          </h3>
          <DonutChart distribution={data.alertDistribution} />
        </div>
      </div>
    </div>
  );
}
