import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOrderData,
  fetchRevenue,
  fetchTrendingItems,
} from "../../../redux/slices/DashboardSlice";

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="w-full flex items-center">
      <label htmlFor="filter" className="flex items-center">
        <span>Filter : </span>
      </label>
      <select
        id="filter"
        value={filter}
        className="border py-1 px-2 rounded-sm text-sm"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="week">Week</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
      </select>
    </div>
  );
};

const Charts = () => {
  const dispatch = useDispatch();
  const dashboard = useSelector((state) => state.dashboard);

  const [filter, setFilter] = useState("month");

  useEffect(() => {
    switch (filter) {
      case "week":
        dispatch(fetchOrderData("week"));
        dispatch(fetchRevenue("week"));
        break;
      case "month":
        dispatch(fetchOrderData("month"));
        dispatch(fetchRevenue("month"));
        break;
      case "year":
        dispatch(fetchOrderData("year"));
        dispatch(fetchRevenue("year"));
        break;
      default:
        dispatch(fetchOrderData("month"));
        dispatch(fetchRevenue("month"));
    }
    dispatch(fetchTrendingItems());
  }, [dispatch, filter]);

  const orderData = {
    chart: {
      type: "line",
    },
    series: [
      {
        name: "orders",
        data: dashboard.orderData?.map((order) => order.order_count),
      },
    ],
    xaxis: {
      categories: dashboard.orderData?.map((order) =>
        filter === "week" ? `week-${order.data.split("-")[1]}` : order.data
      ),
    },
  };

  const trendingItems = {
    series: dashboard.trendingItems.map((item) => Number(item.total_quantity)),

    labels: dashboard.trendingItems.map((item) => item.name),
  };

  const revenueData = {
    chart: {
      type: "line",
    },
    series: [
      {
        name: "revenue in Rupee",
        data: dashboard.revenueData?.map((revenue) => revenue.revenue),
      },
    ],
    xaxis: {
      categories: dashboard.revenueData?.map((revenue) =>
        filter === "week" ? `week-${revenue.data.split("-")[1]}` : revenue.data
      ),
    },
  };

  return (
    <>
      <Filter filter={filter} setFilter={setFilter} />
      <div className="grid grid-cols-2 gap-4 p-4">
        <div className="p-4 bg-white rounded shadow w-full">
          <h2 className="text-lg font-bold mb-2">Trending Items</h2>
          {trendingItems.series?.length > 0 ? (
            <Chart
              options={trendingItems}
              series={trendingItems.series}
              type="pie"
              height={200}
            />
          ) : (
            <p className="w-full h-full flex items-center justify-center text-red-600 font-semibold">
              No Data Found
            </p>
          )}
        </div>
        <div className="p-4 bg-white rounded shadow w-full min-h-[270px] h-full">
          <h2 className="text-lg font-bold mb-2">
            {filter === "month"
              ? "Monthly"
              : filter === "year"
              ? "Yearly"
              : "Weekly"}{" "}
            Total Orders
          </h2>
          {orderData.series?.length > 0 ? (
            <Chart
              options={orderData}
              series={orderData.series}
              type="line"
              height={200}
            />
          ) : (
            <p className="w-full h-full flex items-center justify-center text-red-600 font-semibold">
              No Data Found
            </p>
          )}
        </div>
        <div className="p-4 bg-white rounded shadow min-h-[270px] h-full">
          <h2 className="text-lg font-bold mb-2">
            {filter === "month"
              ? "Monthly"
              : filter === "year"
              ? "Yearly"
              : "Weekly"}{" "}
            Revenue
          </h2>
          {revenueData.series?.length > 0 ? (
            <Chart
              options={revenueData}
              series={revenueData.series}
              type="line"
              height={200}
            />
          ) : (
            <p className="w-full h-full flex items-center justify-center text-red-600 font-semibold">
              No Data Found
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Charts;
