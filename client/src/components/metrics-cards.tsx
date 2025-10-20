import { Info } from "lucide-react";

export function MetricsCards() {
  const metrics = [
    {
      title: "NPS®",
      value: "-100",
      change: "0%",
      hasInfo: true
    },
    {
      title: "Average CSAT",
      value: "5",
      change: "0%",
      hasInfo: true
    },
    {
      title: "Response rate",
      value: "77.8%",
      change: "+7%",
      changeColor: "text-green-600"
    },
    {
      title: "Sent surveys",
      value: "9",
      change: "-18%",
      changeColor: "text-red-600"
    },
    {
      title: "Responses",
      value: "7",
      change: "-12%",
      changeColor: "text-red-600"
    }
  ];

  return (
    <div className="grid grid-cols-5 gap-4 mb-6">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">{metric.title}</h3>
            {metric.hasInfo && (
              <Info className="w-4 h-4 text-gray-400" />
            )}
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-gray-900">{metric.value}</span>
            <span className={`text-sm ${metric.changeColor || 'text-gray-500'}`}>
              {metric.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}