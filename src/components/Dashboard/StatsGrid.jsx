import {
  ArrowDownRight,
  ArrowUpRight,
 
  Eye,
  IndianRupee,
  ShoppingCart,
  Users,
} from "lucide-react";
import React from "react";

const stats = [
  {
    title: "Monthly Revenue",
    value: "₹72,45,380",
    change: "+4.3%",
    trend: "up",
    icon: IndianRupee,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Registered Users",
    value: "6,312",
    change: "+2.1%",
    trend: "up",
    icon: Users,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Orders Processed",
    value: "1,964",
    change: "+6.7%",
    trend: "up",
    icon: ShoppingCart,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Bounce Rate",
    value: "38.2%",
    change: "-1.4%",
    trend: "down",
    icon: Eye,
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    textColor: "text-orange-600 dark:text-orange-400",
  },
];

function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stats, index) => (
        <div
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group "
          key={index}
        >
          <div className="flex items-start justify-between ">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600  dark:text-slate-400 mb-2">
                {stats.title}
              </p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                {stats.value}
              </p>
              <div className=" flex itmes-center space-x-2">
                {stats.trend === "up" ? (
                  <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-red-500 " />
                )}
                <span
                  className={` text-sm font-semibold ${
                    stats.trend === "up"
                      ? "text-emerald-500 "
                      : " text-red-500 "
                  }`}
                >
                  {stats.change}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  vs Last month
                </span>
              </div>
            </div>
            <div
              className={`p-3 rounded-xl ${stats.bgColor} group-hover:scale-110 trasition-all duration-300`}
            >
              {<stats.icon className={`w-6 h-6 ${stats.textColor}`} />}
            </div>
          </div>
          {/* { Progressbar} */}
          <div className="mt-4 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full bg-linear-to-r ${stats.color} rounded-full transition-all duration-100`}
              style={{ width: stats.trend === "up" ? "75%" : "45%" }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsGrid;
