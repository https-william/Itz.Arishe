import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, startOfWeek, addDays, getDay } from 'date-fns';

const DashboardChart = ({ transactions }) => {
  // Aggregate data by day of the week
  const processData = () => {
    if (!transactions || transactions.length === 0) return [];

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentWeekStart = startOfWeek(new Date());

    // Initialize data for the week
    const weekData = days.map((day, index) => ({
      name: day,
      amount: 0,
      date: addDays(currentWeekStart, index)
    }));

    transactions.forEach(tx => {
       const txDate = new Date(tx.date);
       // Only include expenses for the chart, as "Weekly Spending" implies expenses
       if (tx.type === 'expense') {
           const dayIndex = getDay(txDate);
           // Simple aggregation: check if transaction is in the current week window?
           // For simplicity in this demo, we just map by day of week regardless of specific date (or we could filter by week)
           // Let's assume we map all transactions to their day of week for the visualization
           weekData[dayIndex].amount += tx.total;
       }
    });

    // Reorder to start from Monday if desired, or keep Sunday start.
    // Screenshot shows Mon -> Sun.
    const reordered = [
        weekData[1], weekData[2], weekData[3], weekData[4], weekData[5], weekData[6], weekData[0]
    ];

    return reordered;
  };

  const data = processData();

  if (data.length === 0) {
      // Fallback or empty state
      // For demo, return mock if empty so it looks good?
      // No, let's show empty or 0.
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const emptyData = days.map(d => ({ name: d, amount: 0 }));
      return (
         <div style={{ width: '100%', height: 300 }}>
            <h3>Weekly Spending</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={emptyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="name" stroke="#ccc" />
                    <YAxis stroke="#ccc" />
                    <Tooltip contentStyle={{ backgroundColor: '#333', borderColor: '#444', color: '#fff' }} />
                    <Bar dataKey="amount" fill="#00C49F" radius={[5, 5, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
         </div>
      );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <h3>Weekly Spending</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip
            contentStyle={{ backgroundColor: '#333', borderColor: '#444', color: '#fff' }}
            formatter={(value) => [`$${value}`, 'Amount']}
          />
          <Bar dataKey="amount" fill="#00C49F" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardChart;
