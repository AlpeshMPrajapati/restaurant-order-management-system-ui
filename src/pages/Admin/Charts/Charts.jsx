import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMonthWiseOrder,
  fetchMonthWiseRevenue,
  fetchTrendingItems,
} from "../../../redux/slices/DashboardSlice";

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="w-full flex items-center">
      <label htmlFor="filter" className="flex items-center">
        <span>Filter : {" "}</span>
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
        dispatch(fetchMonthWiseOrder("week"));
        dispatch(fetchMonthWiseRevenue("week"));
        break;
      case "month":
        dispatch(fetchMonthWiseOrder("month"));
        dispatch(fetchMonthWiseRevenue("month"));
        break;
      case "year":
        dispatch(fetchMonthWiseOrder("year"));
        dispatch(fetchMonthWiseRevenue("year"));
        break;
      default:
        dispatch(fetchMonthWiseOrder());
        dispatch(fetchMonthWiseRevenue());
    }
    dispatch(fetchTrendingItems());
  }, [dispatch, filter]);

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

  return (
    <>
      <Filter filter={filter} setFilter={setFilter} />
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
          <h2 className="text-lg font-bold mb-2">{filter === "month" ? "Monthly" : filter === "year" ? "Yearly": "Weekly"} Total Orders</h2>
          <Chart
            options={monthWiseOrder}
            series={monthWiseOrder.series}
            type="line"
            height={200}
          />
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-lg font-bold mb-2">{filter === "month" ? "Monthly" : filter === "year" ? "Yearly": "Weekly"}  Revenue</h2>
          <Chart
            options={monthWiseRevenue}
            series={monthWiseRevenue.series}
            type="line"
            height={200}
          />
        </div>
      </div>
    </>
  );
};

export default Charts;
