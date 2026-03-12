export default function StatCard({ icon, value, label, unit }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 px-5 py-4 flex-1 min-w-0">
      <div className="text-2xl">{icon}</div>
      <div>
        <p className="text-2xl font-bold text-gray-800">
          {value}
          {unit && (
            <span className="text-base font-normal text-gray-500 ml-1">
              {unit}
            </span>
          )}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}
