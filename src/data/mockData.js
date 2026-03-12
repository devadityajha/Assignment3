export const generateReportData = (seed = 1) => {
  const units = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5", "Unit 6"];
  return {
    openAlerts: Math.floor((seed * 37) % 120) + 40,
    closingRate: parseFloat((((seed * 13.7) % 40) + 30).toFixed(1)),
    oldestAlert: Math.floor((seed * 19) % 180) + 30,
    alertDistribution: {
      open: 32,
      inProcess: 23,
      acknowledged: 23,
      onWatch: 22,
    },
    unitAlerts: units.map((unit, i) => ({
      unit,
      inProcess: Math.floor(((seed + i) * 3) % 8) + 1,
      unacknowledged: Math.floor(((seed + i) * 5) % 6) + 1,
      onWatch: Math.floor(((seed + i) * 7) % 5) + 1,
    })),
  };
};

export const initialReports = Array.from({ length: 25 }, (_, i) => ({
  id: `default-${i + 1}`,
  title: `Report ${i + 1}`,
  subtitle: `Operations subtitle ${i + 1}`,
  data: generateReportData(i + 1),
}));
