import React, { useState, useMemo, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line } from 'recharts';
import { format, parseISO,  parse } from 'date-fns';
import navDataRaw from './HistoricalNAVData.json'; 

// --- Data & Helpers ---

const NIFTY50_INDEX_NAV = [
    { date: '2019-01-01', value: 100 },
    { date: '2020-01-01', value: 110 },
    { date: '2021-01-01', value: 140 },
    { date: '2022-01-01', value: 160 },
    { date: '2023-01-01', value: 185 },
    { date: '2024-01-01', value: 200 },
    { date: '2024-04-24', value: 212 }
];
// Helper function to normalize date format for parsing
const parseDate = (dateString) => parse(dateString, 'dd-MM-yyyy', new Date());

// The provided returns data for the Trailing Returns Table
const trailingReturnsPeriods = [
    "YTD", "1D", "1W", "1M", "3M", "6M", "1Y", "3Y", "5Y", "SE", "DD", "MAXDD",
];
const focusedReturns = [
    "-1.7%", "0.1%", "2.9%", "7.6%", "2.2%", "10.1%", "43.5%", "23.9%", "22.5%", "-2.6%", "-40.3%",
];
const nifty50Returns = [
    "3.1%", "0.1%", "1.1%", "1.4%", "4.4%", "16.2%", "26.2%", "16.0%", "14.5%", "-1.5%", "-38.4%",
];

const trailingReturnsData = trailingReturnsPeriods.map((period, index) => ({
    period,
    focused: focusedReturns[index],
    nifty50: nifty50Returns[index],
}));

// --- Components ---

const TrailingReturnsTable = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Trailing Returns</h2>
            <button className="text-gray-400 hover:text-gray-600">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                </svg>
            </button>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            NAME
                        </th>
                        {trailingReturnsData.map((item) => (
                            <th
                                key={item.period}
                                className="px-3 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                                {item.period}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                    <tr>
                        <td className="px-3 py-2 whitespace-nowrap font-medium text-gray-900">
                            Focused
                        </td>
                        {focusedReturns.map((value, index) => (
                            <td
                                key={index}
                                className={`px-3 py-2 whitespace-nowrap text-right ${
                                    parseFloat(value) >= 0 ? "text-green-600" : "text-red-600"
                                }`}
                            >
                                {value}
                            </td>
                        ))}
                    </tr>
                    <tr>
                        <td className="px-3 py-2 whitespace-nowrap font-medium text-gray-900">
                            NIFTY50
                        </td>
                        {nifty50Returns.map((value, index) => (
                            <td
                                key={index}
                                className={`px-3 py-2 whitespace-nowrap text-right ${
                                    parseFloat(value) >= 0 ? "text-green-600" : "text-red-600"
                                }`}
                            >
                                {value}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
        </div>
        <p className="text-xs text-gray-500 mt-2">
            Note: Returns above 1 year are annualised.
        </p>
    </div>
);

const EquityCurveChart = () => {
    // Determine the max and min dates from the NAV data
    const sortedNavData = useMemo(() => {
        return navDataRaw
            .map(item => ({
                date: parseDate(item["Historical Mutual Fund NAV of Quant Active Fund Gr"] || item["NAV Date"]),
                nav: parseFloat(item["Column2"] || item["NAV (Rs)"])
            }))
            .filter(item => !isNaN(item.nav) && item.date instanceof Date && !isNaN(item.date))
            .sort((a, b) => a.date - b.date);
    }, []);

    const initialStartDate = format(sortedNavData[0]?.date || new Date(), 'yyyy-MM-dd');
    const initialEndDate = format(sortedNavData[sortedNavData.length - 1]?.date || new Date(), 'yyyy-MM-dd');

    const [startDate, setStartDate] = useState(initialStartDate);
    const [endDate, setEndDate] = useState(initialEndDate);
    const [liveSinceDate, setLiveSinceDate] = useState(initialStartDate);

    // This data is used for the chart
    const chartData = useMemo(() => {
        if (sortedNavData.length === 0) return [];

        const startDt = parseISO(startDate);
        const endDt = parseISO(endDate);

        const focusedData = sortedNavData.filter(item => item.date >= startDt && item.date <= endDt);

        if (focusedData.length === 0) return [];
        
        const initialFocusedNav = focusedData[0]?.nav;
        if (!initialFocusedNav) return [];

        const finalChartData = focusedData.map(focusedItem => {
            const closestNiftyItem = NIFTY50_INDEX_NAV
                .filter(n => parseISO(n.date) <= focusedItem.date)
                .sort((a, b) => parseISO(b.date) - parseISO(a.date))[0];
            
            const niftyValue = closestNiftyItem ? closestNiftyItem.value : 100;
            
            const focusedScaled = (focusedItem.nav / initialFocusedNav) * 100;
            
            const initialNiftyNav = NIFTY50_INDEX_NAV.find(n => n.date === liveSinceDate)?.value || 100;
            const niftyScaled = (niftyValue / initialNiftyNav) * 100;


            return {
                name: format(focusedItem.date, 'dd MMM yy'),
                focused: focusedScaled,
                nifty50: niftyScaled,
                nav: focusedItem.nav,
            };
        });
        
        return finalChartData;
    }, [startDate, endDate, liveSinceDate, sortedNavData]);

    // Update live since date to the earliest available date in the dataset
    useEffect(() => {
        if (sortedNavData.length > 0) {
            setLiveSinceDate(format(sortedNavData[0].date, 'yyyy-MM-dd'));
        }
    }, [sortedNavData]);

    const handleStartDateChange = (e) => setStartDate(e.target.value);
    const handleEndDateChange = (e) => setEndDate(e.target.value);
    
    // Y-Axis domain calculation - dynamic to fit scaled data (0 to max)
    const maxScaledValue = chartData.reduce((max, item) => 
        Math.max(max, item.focused || 0, item.nifty50 || 0), 0);
    const yAxisDomainMax = maxScaledValue > 0 ? Math.ceil(maxScaledValue / 50) * 50 : 200;

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Equity curve</h2>
                <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-500">From date</div>
                    <input
                        type="date"
                        value={startDate}
                        onChange={handleStartDateChange}
                        className="border border-gray-300 p-1.5 rounded-lg text-sm w-32 text-center focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div className="text-sm text-gray-500">To date</div>
                    <input
                        type="date"
                        value={endDate}
                        onChange={handleEndDateChange}
                        className="border border-gray-300 p-1.5 rounded-lg text-sm w-32 text-center focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
            </div>

            <p className="text-xs text-gray-500 mb-4">
                Live since {format(parseISO(liveSinceDate), 'yyyy-MM-dd')} |{" "}
                <a href="#" className="text-blue-600 hover:text-blue-800">
                    Refresh
                </a>
            </p>
            <div className="flex justify-end space-x-4 mb-4 text-sm font-medium">
                <div className="flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-1.5"></span>
                    <span>Focused</span>
                </div>
                <div className="flex items-center">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-1.5"></span>
                    <span>NIFTY50</span>
                </div>
            </div>

            <ResponsiveContainer width="100%" height={400}>
                <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e0e0e0"
                    />
                    <XAxis dataKey="name" 
                        tickFormatter={(value, index) => {
                            if (index === 0 || index === chartData.length - 1 || index % Math.floor(chartData.length / 5) === 0) {
                                return value;
                            }
                            return '';
                        }}
                        tick={{ fill: "#888", fontSize: 10 }}
                    />
                    <YAxis
                        type="number"
                        domain={[0, yAxisDomainMax]}
                        tickFormatter={(value) => value.toString()}
                        tick={{ fill: "#888", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip 
                        labelFormatter={(label) => `Date: ${label}`}
                        formatter={(value, name) => [`${value.toFixed(2)}`, name]}
                    />
                    
                    <Line
                        type="monotone"
                        dataKey="focused"
                        stroke="#10B981"
                        dot={false}
                        strokeWidth={2}
                    />
                    
                    <Line
                        type="monotone"
                        dataKey="nifty50"
                        stroke="#3B82F6"
                        dot={false}
                        strokeWidth={2}
                    />
                    
                    <Area
                        type="monotone"
                        dataKey="nav"
                        stroke="none"
                        fill="url(#colorDrawdown)"
                        fillOpacity={0.7}
                        isAnimationActive={false}
                    />
                    
                    <defs>
                        <linearGradient id="colorDrawdown" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ef4444" stopOpacity={0.05} />
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0.2} />
                        </linearGradient>
                    </defs>
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

const PortfolioDashboard = () => (
    <div className="flex h-screen bg-gray-50 font-sans">
        <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">
                    Portfolios / Focused
                </h1>
                <TrailingReturnsTable />
                <EquityCurveChart />
            </div>
        </main>
        <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white text-xs p-1 flex justify-between items-center z-10">
            <span className="ml-64 bg-green-500 px-2 py-0.5 rounded">30%</span>
            <span className="text-gray-400 mr-4">CMPLY Valid till Apr 19, 2025</span>
        </div>
    </div>
);

export default PortfolioDashboard;