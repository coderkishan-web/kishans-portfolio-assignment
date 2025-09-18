import navData from "../Data/navData.json";

import ReturnsTable from "../components/ReturnsTable";
import DataChart from "../components/DataChart";

export default function Portfolio() {
  // Here you can calculate returns and drawdowns if needed
  const data = navData.map((row, index) => {
    const prev = index > 0 ? navData[index - 1].nav : row.nav;
    const returns = ((row.nav - prev) / prev) * 100; // daily % change
    const maxNav = Math.max(...navData.slice(0, index + 1).map(r => r.nav));
    const drawdown = ((row.nav - maxNav) / maxNav) * 100;

    return {
      date: row.date,
      nav: row.nav,
      returns: parseFloat(returns.toFixed(2)),
      drawdown: parseFloat(drawdown.toFixed(2))
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Portfolio Statistics</h2>
      <ReturnsTable data={data} />
      {/* <EquityCurve data={data} />
      <DrawdownChart data={data} /> */}
      <DataChart data={data}></DataChart>
    </div>
  );
}
