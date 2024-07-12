import React, { useEffect } from "react";
import Chart from "react-apexcharts";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMonthWiseOrder,
  fetchMonthWiseRevenue,
  fetchTrendingItems,
} from "../../../redux/slices/DashboardSlice";

const Charts = () => {
  const dispatch = useDispatch();
  const dashboard = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchMonthWiseOrder());
    dispatch(fetchTrendingItems());
    dispatch(fetchMonthWiseRevenue());
  }, [dispatch]);

  const monthWiseOrder = {
    chart: {
      type: "line",
    },
    series: [
      {
        name: "orders",
        data: dashboard.monthWiseOrder?.map((order) => order.order_count),
      },
    ],
    xaxis: {
      categories: dashboard.monthWiseOrder?.map((order) => order.month),
    },
  };

  const trendingItems = {
    series: dashboard.trendingItems.map((item) => Number(item.total_quantity)),

    labels: dashboard.trendingItems.map((item) => item.name),
  };

  const monthWiseRevenue = {
    chart: {
      type: "line",
    },
    series: [
      {
        name: "revenue in Rupee",
        data: dashboard.monthWiseRevenue.map((revenue) => revenue.total_amount),
      },
    ],
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },
  };
  console.log(dashboard.monthWiseRevenue);
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      <div className="p-4 bg-white rounded shadow w-full">
        <h2 className="text-lg font-bold mb-2">Trending Items</h2>
        <Chart
          options={trendingItems}
          series={trendingItems.series}
          type="pie"
          height={200}
        />
      </div>
      <div className="p-4 bg-white rounded shadow w-full">
        <h2 className="text-lg font-bold mb-2">Total Orders</h2>
        <Chart
          options={monthWiseOrder}
          series={monthWiseOrder.series}
          type="line"
          height={200}
        />
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">Monthly Revenue</h2>
        <Chart
          options={monthWiseRevenue}
          series={monthWiseRevenue.series}
          type="line"
          height={200}
        />
      </div>
    </div>
  );
};

export default Charts;
