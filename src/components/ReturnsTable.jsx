export default function ReturnsTable() {
  const rows = [
    {
      name: "Focused",
      YTD: "-1.7%",
      D1: "0.1%",
      W1: "2.9%",
      M1: "7.6%",
      M3: "2.2%",
      M6: "10.1%",
      Y1: "43.5%",
      Y3: "23.9%",
      Y5: "22.5%",
      DD: "-2.8%",
      MAXDD: "-40.3%",
    },
    {
      name: "NIFTY50",
      YTD: "3.1%",
      D1: "0.1%",
      W1: "1.1%",
      M1: "1.4%",
      M3: "4.4%",
      M6: "16.2%",
      Y1: "26.2%",
      Y3: "16.0%",
      Y5: "14.5%",
      DD: "-1.5%",
      MAXDD: "-30.4%",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mb-10 overflow-x-auto border border-gray-100">
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-5">
        Trailing Returns
      </h3>

      {/* Table */}
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gray-50 sticky top-0 z-10">
          <tr>
            <th className="p-3 text-left font-semibold text-gray-700">NAME</th>
            <th className="p-3 text-center font-semibold text-gray-700">YTD</th>
            <th className="p-3 text-center font-semibold text-gray-700">1D</th>
            <th className="p-3 text-center font-semibold text-gray-700">1W</th>
            <th className="p-3 text-center font-semibold text-gray-700">1M</th>
            <th className="p-3 text-center font-semibold text-gray-700">3M</th>
            <th className="p-3 text-center font-semibold text-gray-700">6M</th>
            <th className="p-3 text-center font-semibold text-gray-700">1Y</th>
            <th className="p-3 text-center font-semibold text-gray-700">3Y</th>
            <th className="p-3 text-center font-semibold text-gray-700">5Y</th>
            <th className="p-3 text-center font-semibold text-gray-700">DD</th>
            <th className="p-3 text-center font-semibold text-gray-700">MAXDD</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b last:border-0 hover:bg-green-50 transition"
            >
              <td className="p-3 font-medium text-gray-900">{row.name}</td>
              <td className="p-3 text-center text-gray-700">{row.YTD}</td>
              <td className="p-3 text-center text-gray-700">{row.D1}</td>
              <td className="p-3 text-center text-gray-700">{row.W1}</td>
              <td className="p-3 text-center text-gray-700">{row.M1}</td>
              <td className="p-3 text-center text-gray-700">{row.M3}</td>
              <td className="p-3 text-center text-gray-700">{row.M6}</td>
              <td className="p-3 text-center text-gray-700">{row.Y1}</td>
              <td className="p-3 text-center text-gray-700">{row.Y3}</td>
              <td className="p-3 text-center text-gray-700">{row.Y5}</td>
              <td
                className={`p-3 text-center font-medium ${
                  row.DD.startsWith("-") ? "text-red-600" : "text-green-600"
                }`}
              >
                {row.DD}
              </td>
              <td
                className={`p-3 text-center font-medium ${
                  row.MAXDD.startsWith("-") ? "text-red-600" : "text-green-600"
                }`}
              >
                {row.MAXDD}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Note */}
      <p className="text-xs text-gray-500 mt-4 italic">
        Note: Returns above 1 year are annualised.
      </p>
    </div>
  );
}
