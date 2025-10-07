import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';



const placeholderData = [
  { month: 'Jan 23', cumulativeReturn: 1000, drawdown: 0 },
  { month: 'Feb 23', cumulativeReturn: 980, drawdown: -20 },
  { month: 'Mar 23', cumulativeReturn: 1050, drawdown: 0 },
  { month: 'Apr 23', cumulativeReturn: 1020, drawdown: -30 },
  { month: 'May 23', cumulativeReturn: 1150, drawdown: 0 },
  { month: 'Jun 23', cumulativeReturn: 1100, drawdown: -50 },
  { month: 'Jul 23', cumulativeReturn: 1200, drawdown: 0 },
  { month: 'Aug 23', cumulativeReturn: 1250, drawdown: 0 },
  { month: 'Sep 23', cumulativeReturn: 1180, drawdown: -70 },
  { month: 'Oct 23', cumulativeReturn: 1300, drawdown: 0 },
  { month: 'Nov 23', cumulativeReturn: 1350, drawdown: 0 },
  { month: 'Dec 23', cumulativeReturn: 1280, drawdown: -70 },
];

const PortfolioChart = ({ data = placeholderData }) => {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          {/* Grid lines */}
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />

          {/* X-Axis for Months */}
          <XAxis dataKey="month" />

          {/* Y-Axis for Equity Curve (Left Side) */}
          <YAxis
            yAxisId="equity"
            orientation="left"
            stroke="#1d4ed8" // Blue color for equity curve
            label={{ value: 'Equity Value', angle: -90, position: 'insideLeft' }}
            domain={['auto', 'auto']} // Auto-adjust range
          />

          {/* Y-Axis for Drawdown (Right Side) - Often in negative values */}
          <YAxis
            yAxisId="drawdown"
            orientation="right"
            stroke="#ef4444" // Red color for drawdown
            label={{ value: 'Drawdown', angle: 90, position: 'insideRight' }}
            domain={['dataMin', 0]} // Drawdown usually starts from the lowest point up to 0
          />

          {/* Tooltip to show data on hover */}
          <Tooltip />
          
          {/* Legend to identify lines/areas */}
          <Legend />

          {/* 1. Equity Curve (Line Chart) */}
          <Line
            yAxisId="equity"
            type="monotone"
            dataKey="cumulativeReturn"
            stroke="#1d4ed8"
            strokeWidth={2}
            name="Cumulative Return (Equity Curve)"
            dot={false} // Dots are optional
          />

          {/* 2. Drawdown (Area Chart) - Fill color from the line to the x-axis */}
          <Area
            yAxisId="drawdown"
            type="monotone"
            dataKey="drawdown"
            stroke="#f87171" // Lighter red stroke
            fill="#fee2e2" // Very light red fill
            name="Drawdown"
          />

        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PortfolioChart;