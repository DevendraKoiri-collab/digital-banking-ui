import React from "react";
import {
  Users,
  Landmark,
  ShieldCheck,
  Globe,
} from "lucide-react";

const FooterStats = () => {
  const stats = [
    {
      icon: <Users size={28} className="text-blue-600" />,
      value: "10M+",
      label: "Happy Users",
    },
    {
      icon: <Landmark size={28} className="text-blue-600" />,
      value: "250+",
      label: "Branches",
    },
    {
      icon: <ShieldCheck size={28} className="text-blue-600" />,
      value: "98%",
      label: "Security Guarantee",
    },
    {
      icon: <Globe size={28} className="text-blue-600" />,
      value: "50+",
      label: "Countries Served",
    },
  ];

  return (
    <div className="w-full mt-20 flex justify-center">
      <div className="w-[90%] bg-white rounded-3xl shadow-lg border border-gray-200 px-10 py-8">
        <div className="grid grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-5 px-6 ${
                index !== stats.length - 1 ? "border-r border-gray-200" : ""
              }`}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                {item.icon}
              </div>

              {/* Text */}
              <div>
                <h2 className="text-3xl font-bold">{item.value}</h2>
                <p className="text-gray-500 text-sm">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FooterStats;