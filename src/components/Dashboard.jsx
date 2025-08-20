import React from 'react';
import './Dashboard.css';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';

// Dummy Data
const timeSpentData = [
  { floor: 'Dairy', time: 3.75 },
  { floor: 'Produce', time: 2.1 },
  { floor: 'Electronics', time: 5.5 },
];

const viewData = [
  { name: 'Milk', viewed: 15, bought: 10 },
  { name: 'Cheese', viewed: 10, bought: 7 },
  { name: 'TV', viewed: 7, bought: 0 },
  { name: 'Laptop', viewed: 4, bought: 0 },
  { name: 'Phone', viewed: 9, bought: 3 },
];

const pieData = [
  { name: 'Viewed Not Bought', value: 11 },
  { name: 'Out of Stock', value: 5 },
  { name: 'Frequent Purchases', value: 8 },
];

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56'];

const Dashboard = () => {
  return (
    <div className="dashboard-layout">
      <div className="top-cards">
        <div className="card blue">
          <h4>🛒 Items Viewed</h4>
          <p>45</p>
        </div>
        <div className="card purple">
          <h4>✅ Items Bought</h4>
          <p>20</p>
        </div>
        <div className="card teal">
          <h4>📦 Out-of-Stock Attempts</h4>
          <p>5</p>
        </div>
        <div className="card orange">
          <h4>🔁 Frequent Items</h4>
          <p>Milk, Cheese</p>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h4>⏱ Time Spent per Floor (in mins)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeSpentData}>
              <XAxis dataKey="floor" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="time" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>📊 Item View vs Buy</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={viewData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="viewed" fill="#8884d8" />
              <Bar dataKey="bought" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h4>🧁 Item Status Breakdown</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card center">
          <h4>📈 Summary</h4>
          <ul>
            <li>Viewed but Not Bought: <strong>11 items</strong></li>
            <li>Out-of-Stock: <strong>5 items</strong></li>
            <li>Frequently Bought: <strong>Milk (3x), Cheese (2x)</strong></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
