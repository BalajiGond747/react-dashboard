import { MoreHorizontal, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
const recentOrders = [
  {
    id: "#5841",
    customer: "Rohit Sharma",
    product: "Dell Inspiron 15",
    amount: "₹72,490",
    status: "completed",
    date: "2025-01-18",
  },
  {
    id: "#5842",
    customer: "Ananya Gupta",
    product: "iPhone 15",
    amount: "₹79,900",
    status: "pending",
    date: "2025-01-18",
  },
  {
    id: "#5843",
    customer: "Vikram Patel",
    product: "OnePlus Buds Pro 2",
    amount: "₹11,999",
    status: "completed",
    date: "2025-01-17",
  },
  {
    id: "#5844",
    customer: "Neha Verma",
    product: "Samsung Galaxy Tab S9",
    amount: "₹64,999",
    status: "cancelled",
    date: "2025-01-16",
  },
];
const topProducts = [
  {
    name: "Dell Inspiron 15",
    sales: 1348,
    revenue: "₹9,76,42,000",
    trend: "up",
    change: "+10%",
  },
  {
    name: "iPhone 15",
    sales: 2195,
    revenue: "₹17,54,90,500",
    trend: "up",
    change: "+7%",
  },
  {
    name: "OnePlus Buds Pro 2",
    sales: 3568,
    revenue: "₹4,27,96,000",
    trend: "down",
    change: "-4%",
  },
  {
    name: "Samsung Galaxy Tab S9",
    sales: 1024,
    revenue: "₹6,65,60,000",
    trend: "up",
    change: "+13%",
  },
];


function TableSection() {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* {recent order} */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Recent Orders
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Latest Customer Orders
              </p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
        </div>
        {/* {Table} */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Order ID
                </th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Customer
                </th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Product
                </th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Amount
                </th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Status
                </th>
                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, index) => (
                <tr className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors" key={index}>
                  <td className="p-4" >
                    <span className=" text-sm font-medium text-blue">
                      {order.id}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className=" text-sm text-slate-800 dark:text-white">
                      {order.customer}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className=" text-sm text-slate-800 dark:text-white">
                      {order.product}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className=" text-sm text-slate-800 dark:text-white">
                      {order.amount}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`text-slate-400 dark:text-white font-medium text-xs px-3 py-1 rounded-full ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className=" text-sm text-slate-800 dark:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                      {order.date}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* {Top Products} */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-slate-800 dark:text-white">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Top Products
              </h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              best performing products
            </p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>
        {/* {Dynamic Data} */}
        <div className="p-6 space-y-4">
          {topProducts.map((product, index) => (
            <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"  key={product.name}  >
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white" >
                  {product.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {product.sales}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {product.revenue}
                </p>
                <div className="flex items-center space-x-1">
                  {product.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      product.trend === "up"
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {product.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TableSection;
