'use client';

import { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  CreditCard,
  Percent,
  Package,
  Clock,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Edit,
  Star,
  Filter,
  Download,
  Zap,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Truck,
  RefreshCw,
  MoreHorizontal,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Target,
  Award,
  PieChart,
  BarChart2,
  Activity,
  Globe,
  Layers,
  Settings,
  Bell,
  Search,
  Plus,
  Minus,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

// Import actual data from JSON files
import ordersData from '@/data/orders.json';
import productsData from '@/data/products.json';
import customersData from '@/data/customers.json';
import metricsData from '@/data/metrics.json';

export default function DashboardOverview() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [comparisonPeriod, setComparisonPeriod] = useState('7d');
  const [showAdvancedMetrics, setShowAdvancedMetrics] = useState(true);

  // Calculate real stats from data
  const stats = useMemo(() => {
    const totalRevenue = ordersData.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = ordersData.length;
    const totalCustomers = customersData.length;
    const activeCustomers = customersData.filter(c => c.status === 'active').length;
    const avgOrderValue = totalRevenue / totalOrders;
    const pendingOrders = ordersData.filter(o => o.status === 'pending').length;
    const processingOrders = ordersData.filter(o => o.status === 'processing').length;
    const shippedOrders = ordersData.filter(o => o.status === 'shipped').length;
    const completedOrders = ordersData.filter(o => o.status === 'completed').length;
    const cancelledOrders = ordersData.filter(o => o.status === 'cancelled').length;
    const activeProducts = productsData.filter(p => p.status === 'active').length;
    const lowStockProducts = productsData.filter(p => p.stock < 50).length;
    const outOfStock = productsData.filter(p => p.stock === 0).length;

    const latestMetrics = metricsData[metricsData.length - 1];

    return {
      totalRevenue,
      totalOrders,
      totalCustomers,
      activeCustomers,
      avgOrderValue,
      pendingOrders,
      processingOrders,
      shippedOrders,
      completedOrders,
      cancelledOrders,
      activeProducts,
      lowStockProducts,
      outOfStock,
      totalProducts: productsData.length,
      conversionRate: latestMetrics?.conversionRate || 3.5,
      bounceRate: 42.3,
      avgSessionDuration: '4m 23s',
      pageViews: 125420,
      uniqueVisitors: 34521,
      returningVisitors: 18934,
    };
  }, []);

  // Get recent orders (latest 8)
  const recentOrders = useMemo(() => {
    return [...ordersData]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 8);
  }, []);

  // Get top products by stock (as proxy for sales)
  const topProducts = useMemo(() => {
    return [...productsData]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6)
      .map(p => ({
        ...p,
        sales: Math.floor(1000 - p.stock + Math.random() * 500),
        revenue: `$${((1000 - p.stock + Math.random() * 500) * p.price / 1000).toFixed(1)}K`,
        trend: p.stock > 200 ? `+${Math.floor(Math.random() * 20)}%` : `-${Math.floor(Math.random() * 10)}%`,
      }));
  }, []);

  // Customer segments from real data
  const customerSegments = useMemo(() => {
    const platinum = customersData.filter(c => c.tier === 'platinum');
    const gold = customersData.filter(c => c.tier === 'gold');
    const silver = customersData.filter(c => c.tier === 'silver');
    const bronze = customersData.filter(c => c.tier === 'bronze');

    return [
      { segment: 'Platinum', count: platinum.length, revenue: `$${(platinum.reduce((s, c) => s + c.totalSpent, 0) / 1000).toFixed(1)}K`, avgOrder: `$${Math.round(platinum.reduce((s, c) => s + c.totalSpent, 0) / platinum.reduce((s, c) => s + c.orders, 0))}`, retention: '94%', color: 'bg-purple-500' },
      { segment: 'Gold', count: gold.length, revenue: `$${(gold.reduce((s, c) => s + c.totalSpent, 0) / 1000).toFixed(1)}K`, avgOrder: `$${Math.round(gold.reduce((s, c) => s + c.totalSpent, 0) / gold.reduce((s, c) => s + c.orders, 0))}`, retention: '78%', color: 'bg-yellow-500' },
      { segment: 'Silver', count: silver.length, revenue: `$${(silver.reduce((s, c) => s + c.totalSpent, 0) / 1000).toFixed(1)}K`, avgOrder: `$${Math.round(silver.reduce((s, c) => s + c.totalSpent, 0) / silver.reduce((s, c) => s + c.orders, 0))}`, retention: '65%', color: 'bg-slate-400' },
      { segment: 'Bronze', count: bronze.length, revenue: `$${(bronze.reduce((s, c) => s + c.totalSpent, 0) / 1000).toFixed(1)}K`, avgOrder: `$${Math.round(bronze.reduce((s, c) => s + c.totalSpent, 0) / bronze.reduce((s, c) => s + c.orders, 0))}`, retention: '45%', color: 'bg-orange-600' },
    ];
  }, []);

  // Regional performance data
  const regionalData = [
    { region: 'North America', orders: 2341, revenue: '$89.4K', growth: '+18.3%', customers: 1245, trend: 'up' },
    { region: 'Europe', orders: 1892, revenue: '$72.1K', growth: '+12.7%', customers: 987, trend: 'up' },
    { region: 'Asia Pacific', orders: 1456, revenue: '$58.3K', growth: '+24.5%', customers: 756, trend: 'up' },
    { region: 'Latin America', orders: 687, revenue: '$24.8K', growth: '-3.2%', customers: 342, trend: 'down' },
    { region: 'Middle East', orders: 423, revenue: '$18.2K', growth: '+8.9%', customers: 198, trend: 'up' },
  ];

  // Marketing channels
  const marketingChannels = [
    { channel: 'Organic Search', visitors: 12543, conversions: 423, rate: '3.4%', cost: '$0', roi: '∞' },
    { channel: 'Paid Search', visitors: 8765, conversions: 312, rate: '3.6%', cost: '$2,450', roi: '340%' },
    { channel: 'Social Media', visitors: 6234, conversions: 187, rate: '3.0%', cost: '$1,200', roi: '280%' },
    { channel: 'Email', visitors: 4521, conversions: 234, rate: '5.2%', cost: '$350', roi: '890%' },
    { channel: 'Direct', visitors: 3876, conversions: 156, rate: '4.0%', cost: '$0', roi: '∞' },
    { channel: 'Referral', visitors: 2134, conversions: 89, rate: '4.2%', cost: '$800', roi: '210%' },
  ];

  // Inventory alerts
  const inventoryAlerts = [
    { product: 'iPhone 15 Pro', sku: 'APL-IP15P-256', stock: 23, threshold: 50, status: 'low' },
    { product: 'Samsung Galaxy S24', sku: 'SAM-GS24-128', stock: 8, threshold: 30, status: 'critical' },
    { product: 'MacBook Air M3', sku: 'APL-MBA-M3-512', stock: 0, threshold: 25, status: 'out' },
    { product: 'iPad Pro 12.9"', sku: 'APL-IPP12-256', stock: 15, threshold: 40, status: 'low' },
    { product: 'AirPods Pro 2', sku: 'APL-APP2', stock: 45, threshold: 100, status: 'low' },
  ];

  // Support tickets
  const supportTickets = [
    { id: 'TKT-4521', customer: 'Alex Johnson', subject: 'Order delivery delayed', priority: 'high', status: 'open', time: '2h ago' },
    { id: 'TKT-4520', customer: 'Maria Garcia', subject: 'Wrong item received', priority: 'high', status: 'in-progress', time: '4h ago' },
    { id: 'TKT-4519', customer: 'James Wilson', subject: 'Refund request', priority: 'medium', status: 'open', time: '6h ago' },
    { id: 'TKT-4518', customer: 'Sarah Brown', subject: 'Product inquiry', priority: 'low', status: 'resolved', time: '8h ago' },
  ];

  const statusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'shipped': return 'bg-blue-100 text-blue-700';
      case 'processing': return 'bg-yellow-100 text-yellow-700';
      case 'pending': return 'bg-gray-100 text-gray-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(2)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(1)}K`;
    return `$${amount.toFixed(2)}`;
  };

  return (
    <div className="p-4 space-y-4">
      {/* Page Header with Multiple Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Enterprise Dashboard</h1>
          <p className="text-sm text-slate-500">Real-time business intelligence • Last updated: Just now</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none"
          >
            <option value="all">All Regions</option>
            <option value="na">North America</option>
            <option value="eu">Europe</option>
            <option value="apac">Asia Pacific</option>
          </select>
          <select
            value={comparisonPeriod}
            onChange={(e) => setComparisonPeriod(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none"
          >
            <option value="1d">vs Yesterday</option>
            <option value="7d">vs Last Week</option>
            <option value="30d">vs Last Month</option>
            <option value="1y">vs Last Year</option>
          </select>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1 px-2 py-1.5 text-xs border rounded-lg ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600'}`}>
            <Filter className="h-3 w-3" />
            Filters
          </button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Download className="h-3 w-3" />
            Export
          </button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Zap className="h-3 w-3" />
            Generate Report
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg">
            <RefreshCw className="h-4 w-4 text-slate-500" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg">
            <Settings className="h-4 w-4 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto">
        {['overview', 'sales', 'inventory', 'customers', 'marketing', 'support', 'reports'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* KPI Stats Grid - 10 cards */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), change: '+12.5%', trend: 'up', icon: DollarSign, color: 'blue' },
          { label: 'Orders', value: stats.totalOrders.toLocaleString(), change: '+8.2%', trend: 'up', icon: ShoppingCart, color: 'green' },
          { label: 'Customers', value: stats.totalCustomers.toLocaleString(), change: '+15.3%', trend: 'up', icon: Users, color: 'purple' },
          { label: 'Avg Order Value', value: formatCurrency(stats.avgOrderValue), change: '+2.4%', trend: 'up', icon: CreditCard, color: 'orange' },
          { label: 'Conversion Rate', value: `${stats.conversionRate}%`, change: '+0.8%', trend: 'up', icon: Percent, color: 'pink' },
          { label: 'Active Products', value: stats.activeProducts.toLocaleString(), change: '+42', trend: 'up', icon: Package, color: 'cyan' },
          { label: 'Pending Orders', value: stats.pendingOrders.toString(), change: '-12', trend: 'down', icon: Clock, color: 'yellow' },
          { label: 'Low Stock Items', value: stats.lowStockProducts.toString(), change: '+5', trend: 'down', icon: AlertTriangle, color: 'red' },
          { label: 'Page Views', value: stats.pageViews.toLocaleString(), change: '+18.7%', trend: 'up', icon: Eye, color: 'indigo' },
          { label: 'Bounce Rate', value: `${stats.bounceRate}%`, change: '-2.1%', trend: 'up', icon: Activity, color: 'teal' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-start justify-between mb-2">
              <div className={`p-1.5 rounded-lg bg-${stat.color}-50`}>
                <stat.icon className={`h-4 w-4 text-${stat.color}-600`} />
              </div>
              <div className={`flex items-center gap-0.5 text-[10px] ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </div>
            </div>
            <div className="text-lg font-bold text-slate-900">{stat.value}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Order Status Pipeline */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-slate-900 text-sm">Order Pipeline</h3>
          <button className="text-xs text-blue-600 hover:underline">View Details</button>
        </div>
        <div className="flex items-center gap-2">
          {[
            { label: 'Pending', value: stats.pendingOrders, icon: Clock, color: 'slate' },
            { label: 'Processing', value: stats.processingOrders, icon: RefreshCw, color: 'yellow' },
            { label: 'Shipped', value: stats.shippedOrders, icon: Truck, color: 'blue' },
            { label: 'Completed', value: stats.completedOrders, icon: CheckCircle, color: 'green' },
            { label: 'Cancelled', value: stats.cancelledOrders, icon: XCircle, color: 'red' },
          ].map((stage, i) => (
            <div key={i} className="flex-1">
              <div className={`bg-${stage.color}-100 rounded-lg p-3 text-center`}>
                <stage.icon className={`h-5 w-5 text-${stage.color}-600 mx-auto mb-1`} />
                <div className={`text-xl font-bold text-${stage.color}-700`}>{stage.value}</div>
                <div className="text-[10px] text-slate-600">{stage.label}</div>
              </div>
              {i < 4 && <ChevronRight className="h-4 w-4 text-slate-300 mx-auto mt-2" />}
            </div>
          ))}
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-slate-900 text-sm">Revenue & Orders Trend</h3>
            <div className="flex items-center gap-1">
              <button className="text-[10px] px-2 py-1 bg-blue-100 text-blue-700 rounded">Revenue</button>
              <button className="text-[10px] px-2 py-1 text-slate-500 hover:bg-slate-100 rounded">Orders</button>
              <button className="text-[10px] px-2 py-1 text-slate-500 hover:bg-slate-100 rounded">Customers</button>
            </div>
          </div>
          <div className="h-48 bg-gradient-to-b from-blue-50 to-white rounded-lg flex items-center justify-center text-slate-400 text-xs">
            [Multi-line Chart - Revenue, Orders, Customers over {metricsData.length} days]
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-100">
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-900">{formatCurrency(metricsData[metricsData.length - 1]?.revenue || 0)}</div>
              <div className="text-[10px] text-slate-500">Today</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-900">{formatCurrency(metricsData.slice(-7).reduce((s, m) => s + m.revenue, 0))}</div>
              <div className="text-[10px] text-slate-500">This Week</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-900">{formatCurrency(metricsData.reduce((s, m) => s + m.revenue, 0))}</div>
              <div className="text-[10px] text-slate-500">This Month</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-slate-900">{formatCurrency(stats.totalRevenue)}</div>
              <div className="text-[10px] text-slate-500">All Time</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900 text-sm mb-3">Products by Category</h3>
          <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 text-xs mb-3">
            [Pie Chart]
          </div>
          <div className="space-y-1.5">
            {(() => {
              const categories = productsData.reduce((acc, p) => {
                acc[p.category] = (acc[p.category] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);
              const total = Object.values(categories).reduce((s, v) => s + v, 0);
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'];
              return Object.entries(categories).slice(0, 5).map(([cat, count], i) => (
                <div key={cat} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${colors[i]}`}></div>
                    <span className="text-slate-600">{cat}</span>
                  </div>
                  <span className="font-medium">{Math.round((count / total) * 100)}%</span>
                </div>
              ));
            })()}
          </div>
        </div>
      </div>

      {/* Regional Performance & Marketing */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-medium text-slate-900 text-sm">Regional Performance</h3>
            <button className="text-[10px] text-blue-600 hover:underline">View map</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Region</th>
                <th className="text-right p-2 font-medium text-slate-600">Orders</th>
                <th className="text-right p-2 font-medium text-slate-600">Revenue</th>
                <th className="text-right p-2 font-medium text-slate-600">Growth</th>
              </tr>
            </thead>
            <tbody>
              {regionalData.map((region, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-2 font-medium text-slate-900">{region.region}</td>
                  <td className="p-2 text-right text-slate-600">{region.orders.toLocaleString()}</td>
                  <td className="p-2 text-right font-medium text-slate-900">{region.revenue}</td>
                  <td className={`p-2 text-right ${region.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{region.growth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-medium text-slate-900 text-sm">Marketing Channels</h3>
            <button className="text-[10px] text-blue-600 hover:underline">View report</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Channel</th>
                <th className="text-right p-2 font-medium text-slate-600">Visitors</th>
                <th className="text-right p-2 font-medium text-slate-600">Conv.</th>
                <th className="text-right p-2 font-medium text-slate-600">ROI</th>
              </tr>
            </thead>
            <tbody>
              {marketingChannels.map((ch, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-2 font-medium text-slate-900">{ch.channel}</td>
                  <td className="p-2 text-right text-slate-600">{ch.visitors.toLocaleString()}</td>
                  <td className="p-2 text-right text-slate-600">{ch.rate}</td>
                  <td className="p-2 text-right font-medium text-green-600">{ch.roi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-medium text-slate-900 text-sm">Recent Orders</h3>
            <button className="text-[10px] text-blue-600 hover:underline">View all ({stats.totalOrders})</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Order</th>
                <th className="text-left p-2 font-medium text-slate-600">Customer</th>
                <th className="text-right p-2 font-medium text-slate-600">Amount</th>
                <th className="text-left p-2 font-medium text-slate-600">Status</th>
                <th className="text-left p-2 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-2 font-medium text-slate-900">{order.id}</td>
                  <td className="p-2 text-slate-600 truncate max-w-[100px]">{order.customer}</td>
                  <td className="p-2 text-right font-medium text-slate-900">${order.total.toFixed(2)}</td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] capitalize ${statusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-2">
                    <div className="flex items-center gap-0.5">
                      <button className="p-0.5 hover:bg-slate-100 rounded"><Eye className="h-3 w-3" /></button>
                      <button className="p-0.5 hover:bg-slate-100 rounded"><Edit className="h-3 w-3" /></button>
                      <button className="p-0.5 hover:bg-slate-100 rounded"><MoreHorizontal className="h-3 w-3" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-medium text-slate-900 text-sm">Top Products</h3>
            <button className="text-[10px] text-blue-600 hover:underline">View all ({stats.totalProducts})</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Product</th>
                <th className="text-right p-2 font-medium text-slate-600">Price</th>
                <th className="text-right p-2 font-medium text-slate-600">Stock</th>
                <th className="text-left p-2 font-medium text-slate-600">Rating</th>
                <th className="text-left p-2 font-medium text-slate-600">Trend</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-2 font-medium text-slate-900 truncate max-w-[120px]">{product.name}</td>
                  <td className="p-2 text-right text-slate-900">${product.price}</td>
                  <td className="p-2 text-right text-slate-600">{product.stock}</td>
                  <td className="p-2">
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                      <span>{product.rating}</span>
                    </div>
                  </td>
                  <td className="p-2">
                    <span className={product.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                      {product.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Segments & Inventory Alerts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-medium text-slate-900 text-sm">Customer Segments</h3>
            <button className="text-[10px] text-blue-600 hover:underline">Segment details</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Segment</th>
                <th className="text-right p-2 font-medium text-slate-600">Count</th>
                <th className="text-right p-2 font-medium text-slate-600">Revenue</th>
                <th className="text-right p-2 font-medium text-slate-600">Avg Order</th>
                <th className="text-right p-2 font-medium text-slate-600">Retention</th>
              </tr>
            </thead>
            <tbody>
              {customerSegments.map((seg, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="p-2">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${seg.color}`}></div>
                      <span className="font-medium text-slate-900">{seg.segment}</span>
                    </div>
                  </td>
                  <td className="p-2 text-right text-slate-600">{seg.count}</td>
                  <td className="p-2 text-right font-medium text-slate-900">{seg.revenue}</td>
                  <td className="p-2 text-right text-slate-600">{seg.avgOrder}</td>
                  <td className="p-2 text-right text-slate-600">{seg.retention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-slate-900 text-sm">Inventory Alerts</h3>
              <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[9px] rounded-full">{inventoryAlerts.length} alerts</span>
            </div>
            <button className="text-[10px] text-blue-600 hover:underline">Manage inventory</button>
          </div>
          <div className="divide-y divide-slate-100">
            {inventoryAlerts.map((alert, i) => (
              <div key={i} className="p-2 hover:bg-slate-50 flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900 text-[11px]">{alert.product}</div>
                  <div className="text-[9px] text-slate-500">{alert.sku}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-medium ${
                    alert.status === 'out' ? 'text-red-600' : alert.status === 'critical' ? 'text-orange-600' : 'text-yellow-600'
                  }`}>
                    {alert.stock} left
                  </span>
                  <button className="px-1.5 py-0.5 bg-blue-600 text-white text-[9px] rounded hover:bg-blue-700">Reorder</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Support Tickets & Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-lg border border-slate-200">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-slate-900 text-sm">Support Tickets</h3>
              <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 text-[9px] rounded-full">3 open</span>
            </div>
            <button className="text-[10px] text-blue-600 hover:underline">View all tickets</button>
          </div>
          <table className="w-full text-[10px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-2 font-medium text-slate-600">Ticket</th>
                <th className="text-left p-2 font-medium text-slate-600">Customer</th>
                <th className="text-left p-2 font-medium text-slate-600">Subject</th>
                <th className="text-left p-2 font-medium text-slate-600">Priority</th>
                <th className="text-left p-2 font-medium text-slate-600">Status</th>
                <th className="text-left p-2 font-medium text-slate-600">Time</th>
              </tr>
            </thead>
            <tbody>
              {supportTickets.map((ticket) => (
                <tr key={ticket.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-2 font-medium text-blue-600">{ticket.id}</td>
                  <td className="p-2 text-slate-600">{ticket.customer}</td>
                  <td className="p-2 text-slate-900 truncate max-w-[150px]">{ticket.subject}</td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] capitalize ${
                      ticket.priority === 'high' ? 'bg-red-100 text-red-700' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] capitalize ${
                      ticket.status === 'open' ? 'bg-blue-100 text-blue-700' : ticket.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="p-2 text-slate-500">{ticket.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-2">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-600">Avg Session Duration</span>
                <span className="font-medium text-slate-900">{stats.avgSessionDuration}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-600">Unique Visitors</span>
                <span className="font-medium text-slate-900">{stats.uniqueVisitors.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-600">Returning Visitors</span>
                <span className="font-medium text-slate-900">{stats.returningVisitors.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-600">Out of Stock</span>
                <span className="font-medium text-red-600">{stats.outOfStock} items</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-2">System Health</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-slate-600">API Status</span>
                </div>
                <span className="text-green-600">Operational</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-slate-600">Database</span>
                </div>
                <span className="text-green-600">Healthy</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  <span className="text-slate-600">CDN</span>
                </div>
                <span className="text-yellow-600">Degraded</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-slate-600">Payment Gateway</span>
                </div>
                <span className="text-green-600">Operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Stats Bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-3">
        <div className="grid grid-cols-8 gap-3 text-[10px]">
          <div>
            <div className="font-medium text-slate-900">Total Products</div>
            <div className="text-slate-600">{productsData.length} items</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Total Orders</div>
            <div className="text-slate-600">{ordersData.length} orders</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Total Customers</div>
            <div className="text-slate-600">{customersData.length} customers</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Active Rate</div>
            <div className="text-slate-600">{Math.round((stats.activeCustomers / stats.totalCustomers) * 100)}%</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Avg Order</div>
            <div className="text-slate-600">{formatCurrency(stats.avgOrderValue)}</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Conversion</div>
            <div className="text-slate-600">{stats.conversionRate}%</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Bounce Rate</div>
            <div className="text-slate-600">{stats.bounceRate}%</div>
          </div>
          <div>
            <div className="font-medium text-slate-900">Last Sync</div>
            <div className="text-green-600">Just now</div>
          </div>
        </div>
      </div>
    </div>
  );
}
