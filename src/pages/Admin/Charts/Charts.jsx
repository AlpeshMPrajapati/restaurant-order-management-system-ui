import React from 'react';
import Chart from 'react-apexcharts';

const Charts = () => {
  const salesOptions = {
    chart: {
      type: 'line'
    },
    series: [{
      name: 'sales',
      data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
    }],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
    }
  };

  const visitorsOptions = {
    chart: {
      type: 'line'
    },
    series: [{
      name: 'visitors',
      data: [900, 800, 700, 600, 500, 400, 300, 200, 100]
    }],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
    }
  };

  const usersOptions = {
    chart: {
      type: 'line'
    },
    series: [{
      name: 'new users',
      data: [100, 200, 300, 400, 500, 600, 700, 800, 900]
    }],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
    }
  };

  const ordersOptions = {
    chart: {
      type: 'line'
    },
    series: [{
      name: 'orders',
      data: [90, 80, 70, 60, 50, 40, 30, 20, 10]
    }],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">Sales Graph</h2>
        <Chart options={salesOptions} series={salesOptions.series} type="line" height={200} />
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">Total Visitors</h2>
        <Chart options={visitorsOptions} series={visitorsOptions.series} type="line" height={200} />
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">New Users</h2>
        <Chart options={usersOptions} series={usersOptions.series} type="line" height={200} />
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-bold mb-2">Total Orders</h2>
        <Chart options={ordersOptions} series={ordersOptions.series} type="line" height={200} />
      </div>
    </div>
  );
};

export default Charts;
