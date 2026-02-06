'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Eye,
  Edit,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  AlertCircle,
  Filter,
  RefreshCw,
  Plus,
  Calendar,
  DollarSign,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Printer,
  FileText,
  Settings,
  BarChart2,
  PieChart,
  Layers,
  Tag,
  Star,
  MessageSquare,
  Send,
  Archive,
  Trash2,
  Copy,
  ExternalLink,
} from 'lucide-react';

import ordersData from '@/data/orders.json';

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'date' | 'total' | 'customer'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const itemsPerPage = 8;

  // Filter and sort orders
  const filteredOrders = useMemo(() => {
    let filtered = [...ordersData];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.email.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(order => order.priority === priorityFilter);
    }

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'total':
          comparison = a.total - b.total;
          break;
        case 'customer':
          comparison = a.customer.localeCompare(b.customer);
          break;
      }
      return sortDirection === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }, [searchQuery, statusFilter, priorityFilter, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Comprehensive stats
  const stats = useMemo(() => {
    const total = ordersData.length;
    const pending = ordersData.filter(o => o.status === 'pending').length;
    const processing = ordersData.filter(o => o.status === 'processing').length;
    const shipped = ordersData.filter(o => o.status === 'shipped').length;
    const completed = ordersData.filter(o => o.status === 'completed').length;
    const cancelled = ordersData.filter(o => o.status === 'cancelled').length;
    const totalRevenue = ordersData.reduce((sum, o) => sum + o.total, 0);
    const avgOrderValue = totalRevenue / total;
    const highPriority = ordersData.filter(o => o.priority === 'high').length;
    const todayOrders = ordersData.filter(o => {
      const orderDate = new Date(o.date);
      const today = new Date();
      return orderDate.toDateString() === today.toDateString();
    }).length;

    return {
      total, pending, processing, shipped, completed, cancelled,
      totalRevenue, avgOrderValue, highPriority, todayOrders,
      fulfillmentRate: Math.round((completed / total) * 100),
      cancellationRate: Math.round((cancelled / total) * 100),
    };
  }, []);

  // Order sources breakdown
  const orderSources = [
    { source: 'Website', count: 234, percentage: 45, trend: '+12%' },
    { source: 'Mobile App', count: 187, percentage: 36, trend: '+28%' },
    { source: 'Phone', count: 56, percentage: 11, trend: '-5%' },
    { source: 'In-Store', count: 42, percentage: 8, trend: '+3%' },
  ];

  // Payment methods
  const paymentMethods = [
    { method: 'Credit Card', count: 312, amount: '$45,230', icon: CreditCard },
    { method: 'PayPal', count: 124, amount: '$18,450', icon: DollarSign },
    { method: 'Bank Transfer', count: 67, amount: '$12,340', icon: FileText },
    { method: 'Cash on Delivery', count: 16, amount: '$2,180', icon: Package },
  ];

  // Recent activity
  const recentActivity = [
    { action: 'Order #ORD-7856 marked as shipped', time: '2 min ago', type: 'shipped' },
    { action: 'New order #ORD-7857 received', time: '5 min ago', type: 'new' },
    { action: 'Payment confirmed for #ORD-7854', time: '12 min ago', type: 'payment' },
    { action: 'Order #ORD-7850 delivered', time: '25 min ago', type: 'delivered' },
    { action: 'Refund processed for #ORD-7845', time: '1 hour ago', type: 'refund' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'processing': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'pending': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-3 w-3" />;
      case 'shipped': return <Truck className="h-3 w-3" />;
      case 'processing': return <Clock className="h-3 w-3" />;
      case 'pending': return <AlertCircle className="h-3 w-3" />;
      case 'cancelled': return <XCircle className="h-3 w-3" />;
      default: return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'normal': return 'text-slate-600 bg-slate-50';
      case 'low': return 'text-slate-400 bg-slate-50';
      default: return 'text-slate-600';
    }
  };

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const toggleSelectOrder = (orderId: string) => {
    setSelectedOrders(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedOrders.length === paginatedOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(paginatedOrders.map(o => o.id));
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Order Management</h1>
          <p className="text-xs text-slate-500">Manage, track, and fulfill customer orders • {stats.total} total orders</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Calendar className="h-3 w-3" />
            Date Range
          </button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Download className="h-3 w-3" />
            Export
          </button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Printer className="h-3 w-3" />
            Print
          </button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="h-3 w-3" />
            New Order
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg">
            <RefreshCw className="h-4 w-4 text-slate-500" />
          </button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg">
            <Settings className="h-4 w-4 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Stats Cards - 2 rows */}
      <div className="grid grid-cols-6 gap-3">
        {[
          { label: 'Total Orders', value: stats.total, icon: Package, change: '+8.2%', trend: 'up', color: 'blue' },
          { label: 'Pending', value: stats.pending, icon: Clock, change: '-12', trend: 'down', color: 'slate' },
          { label: 'Processing', value: stats.processing, icon: RefreshCw, change: '+5', trend: 'up', color: 'yellow' },
          { label: 'Shipped', value: stats.shipped, icon: Truck, change: '+18', trend: 'up', color: 'blue' },
          { label: 'Completed', value: stats.completed, icon: CheckCircle, change: '+24', trend: 'up', color: 'green' },
          { label: 'Cancelled', value: stats.cancelled, icon: XCircle, change: '-3', trend: 'up', color: 'red' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-start justify-between mb-1">
              <stat.icon className={`h-4 w-4 text-${stat.color}-600`} />
              <span className={`text-[10px] flex items-center gap-0.5 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-3">
        {[
          { label: 'Total Revenue', value: `$${(stats.totalRevenue / 1000).toFixed(1)}K`, icon: DollarSign, change: '+15.3%', trend: 'up' },
          { label: 'Avg Order Value', value: `$${stats.avgOrderValue.toFixed(0)}`, icon: CreditCard, change: '+$12', trend: 'up' },
          { label: 'High Priority', value: stats.highPriority, icon: AlertCircle, change: '+3', trend: 'down' },
          { label: 'Today\'s Orders', value: stats.todayOrders || 12, icon: Calendar, change: '+8', trend: 'up' },
          { label: 'Fulfillment Rate', value: `${stats.fulfillmentRate}%`, icon: CheckCircle, change: '+2.1%', trend: 'up' },
          { label: 'Cancel Rate', value: `${stats.cancellationRate}%`, icon: XCircle, change: '-0.5%', trend: 'up' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-start justify-between mb-1">
              <stat.icon className="h-4 w-4 text-slate-600" />
              <span className={`text-[10px] flex items-center gap-0.5 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Order Pipeline */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="font-medium text-slate-900 text-sm mb-3">Order Fulfillment Pipeline</h3>
        <div className="flex items-center">
          {[
            { label: 'Received', value: stats.pending + stats.processing, color: 'slate' },
            { label: 'Confirmed', value: Math.floor((stats.pending + stats.processing) * 0.8), color: 'blue' },
            { label: 'Picked', value: Math.floor(stats.shipped * 0.9), color: 'indigo' },
            { label: 'Packed', value: Math.floor(stats.shipped * 0.95), color: 'purple' },
            { label: 'Shipped', value: stats.shipped, color: 'cyan' },
            { label: 'In Transit', value: Math.floor(stats.shipped * 0.6), color: 'teal' },
            { label: 'Delivered', value: stats.completed, color: 'green' },
          ].map((stage, i) => (
            <div key={i} className="flex-1 text-center">
              <div className={`h-2 bg-${stage.color}-200 ${i === 0 ? 'rounded-l-full' : ''} ${i === 6 ? 'rounded-r-full' : ''}`}>
                <div className={`h-full bg-${stage.color}-500 rounded-full`} style={{ width: '70%' }}></div>
              </div>
              <div className="text-lg font-bold text-slate-900 mt-2">{stage.value}</div>
              <div className="text-[10px] text-slate-500">{stage.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-lg border border-slate-200 p-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by order ID, customer name, email, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none">
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none">
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none">
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} className={`flex items-center gap-1 px-3 py-2 text-xs border rounded-lg ${showAdvancedFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600'}`}>
            <Filter className="h-3 w-3" />
            More
          </button>
        </div>

        {showAdvancedFilters && (
          <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-6 gap-3">
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs">
              <option>All Regions</option>
              <option>North America</option>
              <option>Europe</option>
              <option>Asia Pacific</option>
            </select>
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs">
              <option>All Channels</option>
              <option>Website</option>
              <option>Mobile App</option>
              <option>Phone</option>
            </select>
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs">
              <option>All Shipping</option>
              <option>Standard</option>
              <option>Express</option>
              <option>Same Day</option>
            </select>
            <input type="text" placeholder="Min Amount" className="px-2 py-1.5 border border-slate-200 rounded text-xs" />
            <input type="text" placeholder="Max Amount" className="px-2 py-1.5 border border-slate-200 rounded text-xs" />
            <button className="px-2 py-1.5 bg-slate-100 text-slate-600 rounded text-xs hover:bg-slate-200">Reset All</button>
          </div>
        )}
      </div>

      {/* Bulk Actions Bar */}
      {selectedOrders.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
          <span className="text-sm text-blue-700">{selectedOrders.length} orders selected</span>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-100">
              <Truck className="h-3 w-3" /> Mark Shipped
            </button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-100">
              <Printer className="h-3 w-3" /> Print Labels
            </button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-100">
              <Mail className="h-3 w-3" /> Send Updates
            </button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700 hover:bg-blue-100">
              <Archive className="h-3 w-3" /> Archive
            </button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-red-200 rounded text-red-700 hover:bg-red-100">
              <Trash2 className="h-3 w-3" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-4 gap-4">
        {/* Orders Table - 3 columns */}
        <div className="col-span-3 bg-white rounded-lg border border-slate-200 overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-2 text-left">
                  <input type="checkbox" checked={selectedOrders.length === paginatedOrders.length} onChange={toggleSelectAll} className="rounded" />
                </th>
                <th className="text-left p-2 font-medium text-slate-600">
                  <button onClick={() => handleSort('date')} className="flex items-center gap-1 hover:text-slate-900">
                    Order <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="text-left p-2 font-medium text-slate-600">
                  <button onClick={() => handleSort('customer')} className="flex items-center gap-1 hover:text-slate-900">
                    Customer <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="text-left p-2 font-medium text-slate-600">Date</th>
                <th className="text-left p-2 font-medium text-slate-600">Items</th>
                <th className="text-left p-2 font-medium text-slate-600">
                  <button onClick={() => handleSort('total')} className="flex items-center gap-1 hover:text-slate-900">
                    Total <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="text-left p-2 font-medium text-slate-600">Payment</th>
                <th className="text-left p-2 font-medium text-slate-600">Priority</th>
                <th className="text-left p-2 font-medium text-slate-600">Status</th>
                <th className="text-left p-2 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((order) => (
                <tr key={order.id} className={`border-t border-slate-100 hover:bg-slate-50 ${selectedOrders.includes(order.id) ? 'bg-blue-50' : ''}`}>
                  <td className="p-2">
                    <input type="checkbox" checked={selectedOrders.includes(order.id)} onChange={() => toggleSelectOrder(order.id)} className="rounded" />
                  </td>
                  <td className="p-2">
                    <div className="font-medium text-blue-600">{order.id}</div>
                    <div className="text-[10px] text-slate-400">via Website</div>
                  </td>
                  <td className="p-2">
                    <div className="font-medium text-slate-900">{order.customer}</div>
                    <div className="text-[10px] text-slate-500">{order.email}</div>
                  </td>
                  <td className="p-2 text-slate-600">{order.date}</td>
                  <td className="p-2 text-slate-600">{order.items} items</td>
                  <td className="p-2 font-medium text-slate-900">${order.total.toFixed(2)}</td>
                  <td className="p-2">
                    <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded text-[10px]">Paid</span>
                  </td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] capitalize ${getPriorityColor(order.priority)}`}>
                      {order.priority}
                    </span>
                  </td>
                  <td className="p-2">
                    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium border capitalize ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-2">
                    <div className="flex items-center gap-0.5">
                      <button className="p-1 hover:bg-slate-100 rounded" title="View"><Eye className="h-3 w-3 text-slate-500" /></button>
                      <button className="p-1 hover:bg-slate-100 rounded" title="Edit"><Edit className="h-3 w-3 text-slate-500" /></button>
                      <button className="p-1 hover:bg-slate-100 rounded" title="Print"><Printer className="h-3 w-3 text-slate-500" /></button>
                      <button className="p-1 hover:bg-slate-100 rounded" title="More"><MoreHorizontal className="h-3 w-3 text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between p-3 border-t border-slate-200 bg-slate-50">
            <div className="text-xs text-slate-500">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50">
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => setCurrentPage(page)} className={`px-2.5 py-1 rounded text-xs ${currentPage === page ? 'bg-blue-600 text-white' : 'border border-slate-200 hover:bg-slate-50'}`}>
                  {page}
                </button>
              ))}
              {totalPages > 5 && <span className="px-1 text-slate-400">...</span>}
              <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Order Sources */}
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-3">Order Sources</h3>
            <div className="space-y-2">
              {orderSources.map((source, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-slate-600">{source.source}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">{source.count}</span>
                    <span className={`text-[10px] ${source.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{source.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-3">Payment Methods</h3>
            <div className="space-y-2">
              {paymentMethods.map((pm, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                  <div className="flex items-center gap-2">
                    <pm.icon className="h-3 w-3 text-slate-500" />
                    <span className="text-xs text-slate-700">{pm.method}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium">{pm.amount}</div>
                    <div className="text-[10px] text-slate-500">{pm.count} orders</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-3">Recent Activity</h3>
            <div className="space-y-2">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-2 p-2 hover:bg-slate-50 rounded">
                  <div className={`w-2 h-2 rounded-full mt-1 ${
                    activity.type === 'shipped' ? 'bg-blue-500' :
                    activity.type === 'new' ? 'bg-green-500' :
                    activity.type === 'payment' ? 'bg-purple-500' :
                    activity.type === 'delivered' ? 'bg-emerald-500' : 'bg-red-500'
                  }`}></div>
                  <div>
                    <div className="text-xs text-slate-700">{activity.action}</div>
                    <div className="text-[10px] text-slate-400">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
