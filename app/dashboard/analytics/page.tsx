'use client';

import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Eye,
  MousePointer,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  BarChart3,
  PieChart,
  LineChart,
  Target,
  Percent,
  Activity,
  Zap,
} from 'lucide-react';

const trafficSources = [
  { source: 'Organic Search', visitors: 45678, percentage: '38.2%', change: '+12%', sessions: 52341, bounceRate: '42.3%', duration: '3:45' },
  { source: 'Direct', visitors: 28934, percentage: '24.2%', change: '+8%', sessions: 31245, bounceRate: '35.6%', duration: '4:12' },
  { source: 'Social Media', visitors: 18923, percentage: '15.8%', change: '+22%', sessions: 21456, bounceRate: '48.9%', duration: '2:34' },
  { source: 'Email', visitors: 12456, percentage: '10.4%', change: '+5%', sessions: 14567, bounceRate: '28.4%', duration: '5:23' },
  { source: 'Referral', visitors: 8934, percentage: '7.5%', change: '-3%', sessions: 9876, bounceRate: '38.7%', duration: '3:56' },
  { source: 'Paid Search', visitors: 4678, percentage: '3.9%', change: '+15%', sessions: 5234, bounceRate: '45.2%', duration: '2:45' },
];

const topPages = [
  { page: '/products/macbook-pro', views: 45678, uniqueViews: 38934, avgTime: '4:23', bounceRate: '32.4%', exits: '18.5%' },
  { page: '/products/iphone-15-pro', views: 38456, uniqueViews: 32145, avgTime: '3:56', bounceRate: '35.6%', exits: '22.3%' },
  { page: '/checkout', views: 28934, uniqueViews: 24567, avgTime: '5:12', bounceRate: '12.8%', exits: '45.6%' },
  { page: '/products/airpods-pro', views: 24567, uniqueViews: 20345, avgTime: '3:34', bounceRate: '38.9%', exits: '24.5%' },
  { page: '/cart', views: 21345, uniqueViews: 18234, avgTime: '2:45', bounceRate: '28.4%', exits: '35.2%' },
  { page: '/account/orders', views: 18234, uniqueViews: 15678, avgTime: '4:56', bounceRate: '22.3%', exits: '28.7%' },
];

const conversionFunnel = [
  { stage: 'Homepage Visitors', count: 125678, rate: '100%', dropoff: '' },
  { stage: 'Product Views', count: 89456, rate: '71.2%', dropoff: '-28.8%' },
  { stage: 'Add to Cart', count: 34567, rate: '27.5%', dropoff: '-61.4%' },
  { stage: 'Checkout Started', count: 18934, rate: '15.1%', dropoff: '-45.2%' },
  { stage: 'Purchase Complete', count: 12456, rate: '9.9%', dropoff: '-34.2%' },
];

const deviceBreakdown = [
  { device: 'Desktop', visitors: 58934, percentage: '49.3%', revenue: '$892K', convRate: '4.2%', icon: Monitor },
  { device: 'Mobile', visitors: 48234, percentage: '40.4%', revenue: '$456K', convRate: '2.8%', icon: Smartphone },
  { device: 'Tablet', visitors: 12345, percentage: '10.3%', revenue: '$123K', convRate: '3.1%', icon: Tablet },
];

const geographicData = [
  { country: 'United States', visitors: 68934, percentage: '57.7%', revenue: '$1.2M', orders: 8934 },
  { country: 'United Kingdom', visitors: 18234, percentage: '15.3%', revenue: '$324K', orders: 2341 },
  { country: 'Canada', visitors: 12456, percentage: '10.4%', revenue: '$198K', orders: 1567 },
  { country: 'Australia', visitors: 8934, percentage: '7.5%', revenue: '$156K', orders: 1234 },
  { country: 'Germany', visitors: 6789, percentage: '5.7%', revenue: '$112K', orders: 892 },
  { country: 'Other', visitors: 4156, percentage: '3.5%', revenue: '$78K', orders: 567 },
];

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');
  const [compareMode, setCompareMode] = useState(false);

  return (
    <div className="p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Analytics Dashboard</h1>
          <p className="text-sm text-slate-500">Track website performance and user behavior</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5"
          >
            <option value="1d">Today</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm border rounded-lg ${
              compareMode ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200'
            }`}
          >
            Compare
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-6 gap-4 mb-4">
        {[
          { label: 'Total Visitors', value: '119,513', change: '+12.5%', trend: 'up', icon: Users },
          { label: 'Page Views', value: '456,789', change: '+8.3%', trend: 'up', icon: Eye },
          { label: 'Sessions', value: '134,567', change: '+15.2%', trend: 'up', icon: Activity },
          { label: 'Bounce Rate', value: '42.3%', change: '-3.2%', trend: 'down', icon: ArrowDownRight },
          { label: 'Avg. Duration', value: '3:45', change: '+0:23', trend: 'up', icon: Clock },
          { label: 'Conversion', value: '3.24%', change: '+0.8%', trend: 'up', icon: Target },
        ].map((metric, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-center justify-between mb-1">
              <metric.icon className="h-4 w-4 text-blue-600" />
              <span className={`flex items-center gap-0.5 text-xs ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {metric.change}
              </span>
            </div>
            <div className="text-lg font-bold text-slate-900">{metric.value}</div>
            <div className="text-xs text-slate-500">{metric.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2 bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-slate-900">Traffic Overview</h3>
            <div className="flex items-center gap-2">
              <button className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">Visitors</button>
              <button className="text-xs px-2 py-1 text-slate-500 hover:bg-slate-100 rounded">Sessions</button>
              <button className="text-xs px-2 py-1 text-slate-500 hover:bg-slate-100 rounded">Page Views</button>
            </div>
          </div>
          <div className="h-64 bg-gradient-to-b from-blue-50 to-white rounded-lg flex items-center justify-center text-slate-400 text-sm">
            [Line Chart - Traffic Over Time]
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900 mb-4">Device Breakdown</h3>
          <div className="h-40 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 text-sm mb-4">
            [Pie Chart]
          </div>
          <div className="space-y-3">
            {deviceBreakdown.map((device, i) => (
              <div key={i} className="flex items-center gap-3">
                <device.icon className="h-4 w-4 text-slate-400" />
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-700">{device.device}</span>
                    <span className="font-medium">{device.percentage}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full mt-1">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: device.percentage }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conversion Funnel & Traffic Sources */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Conversion Funnel */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900 mb-4">Conversion Funnel</h3>
          <div className="space-y-3">
            {conversionFunnel.map((stage, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-700">{stage.stage}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-slate-900">{stage.count.toLocaleString()}</span>
                    <span className="text-slate-500 w-12 text-right">{stage.rate}</span>
                    {stage.dropoff && (
                      <span className="text-red-500 text-xs w-16 text-right">{stage.dropoff}</span>
                    )}
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all"
                    style={{ width: stage.rate }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-medium text-slate-900">Traffic Sources</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Source</th>
                <th className="text-right p-2 font-medium text-slate-600">Visitors</th>
                <th className="text-right p-2 font-medium text-slate-600">%</th>
                <th className="text-right p-2 font-medium text-slate-600">Bounce</th>
                <th className="text-right p-2 font-medium text-slate-600">Duration</th>
              </tr>
            </thead>
            <tbody>
              {trafficSources.map((source, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-2 font-medium text-slate-900">{source.source}</td>
                  <td className="p-2 text-right text-slate-600">{source.visitors.toLocaleString()}</td>
                  <td className="p-2 text-right text-slate-600">{source.percentage}</td>
                  <td className="p-2 text-right text-slate-600">{source.bounceRate}</td>
                  <td className="p-2 text-right text-slate-600">{source.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Pages & Geographic */}
      <div className="grid grid-cols-2 gap-4">
        {/* Top Pages */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-medium text-slate-900">Top Pages</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Page</th>
                <th className="text-right p-2 font-medium text-slate-600">Views</th>
                <th className="text-right p-2 font-medium text-slate-600">Avg Time</th>
                <th className="text-right p-2 font-medium text-slate-600">Bounce</th>
              </tr>
            </thead>
            <tbody>
              {topPages.map((page, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-2 font-mono text-xs text-blue-600 truncate max-w-[200px]">{page.page}</td>
                  <td className="p-2 text-right text-slate-600">{page.views.toLocaleString()}</td>
                  <td className="p-2 text-right text-slate-600">{page.avgTime}</td>
                  <td className="p-2 text-right text-slate-600">{page.bounceRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-medium text-slate-900">Geographic Distribution</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Country</th>
                <th className="text-right p-2 font-medium text-slate-600">Visitors</th>
                <th className="text-right p-2 font-medium text-slate-600">Revenue</th>
                <th className="text-right p-2 font-medium text-slate-600">Orders</th>
              </tr>
            </thead>
            <tbody>
              {geographicData.map((geo, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-2 font-medium text-slate-900">{geo.country}</td>
                  <td className="p-2 text-right text-slate-600">{geo.visitors.toLocaleString()}</td>
                  <td className="p-2 text-right text-slate-900">{geo.revenue}</td>
                  <td className="p-2 text-right text-slate-600">{geo.orders.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
