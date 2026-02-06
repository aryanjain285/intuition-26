'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Plus,
  Eye,
  Edit,
  Mail,
  DollarSign,
  ShoppingCart,
  Star,
  Users,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Filter,
  MoreHorizontal,
  Trash2,
  Tag,
  Send,
  UserCheck,
  UserX,
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Globe,
  Activity,
  Heart,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Zap,
  Target,
  Award,
  CreditCard,
  Repeat,
  UserPlus,
  BarChart3,
  PieChart,
  Percent,
  Wallet,
  Gift,
  Bell,
  Settings,
  Share2,
  Copy,
  ExternalLink,
} from 'lucide-react';

// Import actual data
import customersData from '@/data/customers.json';

// Simulated additional data
const customerSegments = [
  { segment: 'Champions', count: 847, value: 1250000, color: 'bg-purple-500' },
  { segment: 'Loyal', count: 1523, value: 890000, color: 'bg-blue-500' },
  { segment: 'Potential', count: 2341, value: 450000, color: 'bg-green-500' },
  { segment: 'New', count: 892, value: 120000, color: 'bg-cyan-500' },
  { segment: 'At Risk', count: 567, value: 340000, color: 'bg-yellow-500' },
  { segment: 'Dormant', count: 1234, value: 89000, color: 'bg-red-500' },
];

const acquisitionChannels = [
  { channel: 'Organic Search', customers: 2847, percentage: 32, trend: '+12%' },
  { channel: 'Paid Ads', customers: 1923, percentage: 22, trend: '+8%' },
  { channel: 'Social Media', customers: 1567, percentage: 18, trend: '+23%' },
  { channel: 'Referral', customers: 1234, percentage: 14, trend: '+5%' },
  { channel: 'Email', customers: 789, percentage: 9, trend: '-3%' },
  { channel: 'Direct', customers: 456, percentage: 5, trend: '+1%' },
];

const recentActivity = [
  { type: 'signup', customer: 'Emma Wilson', action: 'Created account', time: '2 min ago', icon: UserPlus },
  { type: 'purchase', customer: 'James Chen', action: 'Placed order #7892', time: '5 min ago', icon: ShoppingCart },
  { type: 'upgrade', customer: 'Sarah Miller', action: 'Upgraded to Gold tier', time: '12 min ago', icon: Award },
  { type: 'review', customer: 'Michael Brown', action: 'Left 5-star review', time: '18 min ago', icon: Star },
  { type: 'support', customer: 'Lisa Anderson', action: 'Opened support ticket', time: '25 min ago', icon: MessageSquare },
  { type: 'referral', customer: 'David Kim', action: 'Referred 3 friends', time: '32 min ago', icon: Share2 },
  { type: 'churn', customer: 'Jennifer Lee', action: 'Cancelled subscription', time: '45 min ago', icon: UserX },
  { type: 'return', customer: 'Robert Taylor', action: 'Initiated return', time: '1 hr ago', icon: RefreshCw },
];

const geographicData = [
  { region: 'North America', customers: 4523, revenue: 2340000, growth: '+15%' },
  { region: 'Europe', customers: 2847, revenue: 1560000, growth: '+12%' },
  { region: 'Asia Pacific', customers: 1923, revenue: 890000, growth: '+28%' },
  { region: 'Latin America', customers: 756, revenue: 340000, growth: '+18%' },
  { region: 'Middle East', customers: 423, revenue: 210000, growth: '+9%' },
  { region: 'Africa', customers: 234, revenue: 89000, growth: '+34%' },
];

const cohortData = [
  { month: 'Jan 2024', acquired: 892, retained: 756, retention: 85 },
  { month: 'Feb 2024', acquired: 1023, retained: 845, retention: 83 },
  { month: 'Mar 2024', acquired: 1156, retained: 982, retention: 85 },
  { month: 'Apr 2024', acquired: 987, retained: 810, retention: 82 },
  { month: 'May 2024', acquired: 1234, retained: 1050, retention: 85 },
  { month: 'Jun 2024', acquired: 1089, retained: 958, retention: 88 },
];

const supportMetrics = [
  { metric: 'Open Tickets', value: 156, change: -12, status: 'good' },
  { metric: 'Avg Response Time', value: '2.4h', change: -18, status: 'good' },
  { metric: 'Resolution Rate', value: '94%', change: 3, status: 'good' },
  { metric: 'CSAT Score', value: '4.7/5', change: 2, status: 'good' },
  { metric: 'NPS Score', value: '+67', change: 5, status: 'good' },
  { metric: 'Escalations', value: 23, change: 8, status: 'warning' },
];

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [segmentFilter, setSegmentFilter] = useState('all');
  const [channelFilter, setChannelFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30d');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'name' | 'orders' | 'totalSpent' | 'joined'>('totalSpent');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'cards' | 'analytics'>('table');
  const [showBulkActions, setShowBulkActions] = useState(false);
  const itemsPerPage = 10;

  // Filter and sort customers
  const filteredCustomers = useMemo(() => {
    let filtered = [...customersData];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(customer =>
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        customer.id.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(customer => customer.status === statusFilter);
    }

    if (tierFilter !== 'all') {
      filtered = filtered.filter(customer => customer.tier === tierFilter);
    }

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'orders':
          comparison = a.orders - b.orders;
          break;
        case 'totalSpent':
          comparison = a.totalSpent - b.totalSpent;
          break;
        case 'joined':
          comparison = new Date(a.joined).getTime() - new Date(b.joined).getTime();
          break;
      }
      return sortDirection === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }, [searchQuery, statusFilter, tierFilter, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = useMemo(() => ({
    total: customersData.length,
    active: customersData.filter(c => c.status === 'active').length,
    inactive: customersData.filter(c => c.status === 'inactive').length,
    platinum: customersData.filter(c => c.tier === 'platinum').length,
    gold: customersData.filter(c => c.tier === 'gold').length,
    silver: customersData.filter(c => c.tier === 'silver').length,
    bronze: customersData.filter(c => c.tier === 'bronze').length,
    totalRevenue: customersData.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrderValue: customersData.reduce((sum, c) => sum + c.totalSpent, 0) / customersData.reduce((sum, c) => sum + c.orders, 0),
    totalOrders: customersData.reduce((sum, c) => sum + c.orders, 0),
  }), []);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-100 text-purple-700';
      case 'gold': return 'bg-yellow-100 text-yellow-700';
      case 'silver': return 'bg-gray-200 text-gray-700';
      case 'bronze': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'inactive': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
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

  const toggleSelectAll = () => {
    if (selectedCustomers.length === paginatedCustomers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(paginatedCustomers.map(c => c.id));
    }
  };

  const toggleSelectCustomer = (id: string) => {
    setSelectedCustomers(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-4 space-y-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Customer Management</h1>
          <p className="text-sm text-slate-500">Comprehensive customer relationship management dashboard</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
            <option value="all">All time</option>
          </select>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <RefreshCw className="h-4 w-4" />
            Sync CRM
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Add Customer
          </button>
        </div>
      </div>

      {/* Main KPI Stats - Row 1 */}
      <div className="grid grid-cols-6 gap-3">
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <Users className="h-4 w-4 text-blue-500" />
            <span className="text-xs text-green-600 flex items-center"><ArrowUp className="h-3 w-3" />12%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">10,706</div>
          <div className="text-xs text-slate-500">Total Customers</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '78%' }}></div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <UserCheck className="h-4 w-4 text-green-500" />
            <span className="text-xs text-green-600 flex items-center"><ArrowUp className="h-3 w-3" />8%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">8,234</div>
          <div className="text-xs text-slate-500">Active Customers</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" style={{ width: '77%' }}></div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <UserPlus className="h-4 w-4 text-cyan-500" />
            <span className="text-xs text-green-600 flex items-center"><ArrowUp className="h-3 w-3" />23%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">1,892</div>
          <div className="text-xs text-slate-500">New This Month</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-500 rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <UserX className="h-4 w-4 text-red-500" />
            <span className="text-xs text-red-600 flex items-center"><ArrowUp className="h-3 w-3" />3%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">234</div>
          <div className="text-xs text-slate-500">Churned This Month</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 rounded-full" style={{ width: '12%' }}></div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <Target className="h-4 w-4 text-purple-500" />
            <span className="text-xs text-green-600 flex items-center"><ArrowUp className="h-3 w-3" />5%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">87.4%</div>
          <div className="text-xs text-slate-500">Retention Rate</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: '87%' }}></div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-1">
            <Repeat className="h-4 w-4 text-orange-500" />
            <span className="text-xs text-green-600 flex items-center"><ArrowUp className="h-3 w-3" />7%</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">3.2x</div>
          <div className="text-xs text-slate-500">Repeat Purchase Rate</div>
          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 rounded-full" style={{ width: '64%' }}></div>
          </div>
        </div>
      </div>

      {/* Financial KPIs - Row 2 */}
      <div className="grid grid-cols-6 gap-3">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <DollarSign className="h-4 w-4 text-white/80" />
            <span className="text-xs text-white/80 flex items-center"><ArrowUp className="h-3 w-3" />18%</span>
          </div>
          <div className="text-2xl font-bold">$5.47M</div>
          <div className="text-xs text-white/80">Total Lifetime Value</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <Wallet className="h-4 w-4 text-white/80" />
            <span className="text-xs text-white/80 flex items-center"><ArrowUp className="h-3 w-3" />12%</span>
          </div>
          <div className="text-2xl font-bold">$512</div>
          <div className="text-xs text-white/80">Avg Customer LTV</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <CreditCard className="h-4 w-4 text-white/80" />
            <span className="text-xs text-white/80 flex items-center"><ArrowUp className="h-3 w-3" />9%</span>
          </div>
          <div className="text-2xl font-bold">$127</div>
          <div className="text-xs text-white/80">Avg Order Value</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <ShoppingCart className="h-4 w-4 text-white/80" />
            <span className="text-xs text-white/80 flex items-center"><ArrowUp className="h-3 w-3" />15%</span>
          </div>
          <div className="text-2xl font-bold">43,256</div>
          <div className="text-xs text-white/80">Total Orders</div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <Gift className="h-4 w-4 text-white/80" />
            <span className="text-xs text-white/80 flex items-center"><ArrowUp className="h-3 w-3" />34%</span>
          </div>
          <div className="text-2xl font-bold">2,847</div>
          <div className="text-xs text-white/80">Referrals Made</div>
        </div>
        <div className="bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg p-3 text-white">
          <div className="flex items-center justify-between mb-1">
            <Percent className="h-4 w-4 text-white/80" />
            <span className="text-xs text-red-200 flex items-center"><ArrowDown className="h-3 w-3" />2%</span>
          </div>
          <div className="text-2xl font-bold">$45.20</div>
          <div className="text-xs text-white/80">Customer Acq. Cost</div>
        </div>
      </div>

      {/* Customer Segmentation & Acquisition */}
      <div className="grid grid-cols-3 gap-4">
        {/* Customer Segments */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Customer Segments (RFM)</h3>
            <button className="text-xs text-blue-600 hover:underline">View Details</button>
          </div>
          <div className="space-y-3">
            {customerSegments.map((segment, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${segment.color}`}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">{segment.segment}</span>
                    <span className="text-sm text-slate-900">{segment.count.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>${(segment.value / 1000).toFixed(0)}K value</span>
                    <span>{((segment.count / 7404) * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acquisition Channels */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Acquisition Channels</h3>
            <button className="text-xs text-blue-600 hover:underline">Analytics</button>
          </div>
          <div className="space-y-3">
            {acquisitionChannels.map((channel, i) => (
              <div key={i}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-700">{channel.channel}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-900 font-medium">{channel.customers.toLocaleString()}</span>
                    <span className={`text-xs ${channel.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{channel.trend}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${channel.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Recent Activity</h3>
            <button className="text-xs text-blue-600 hover:underline">View All</button>
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`p-1.5 rounded-full ${
                  activity.type === 'signup' ? 'bg-green-100 text-green-600' :
                  activity.type === 'purchase' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'upgrade' ? 'bg-purple-100 text-purple-600' :
                  activity.type === 'review' ? 'bg-yellow-100 text-yellow-600' :
                  activity.type === 'support' ? 'bg-orange-100 text-orange-600' :
                  activity.type === 'referral' ? 'bg-cyan-100 text-cyan-600' :
                  activity.type === 'churn' ? 'bg-red-100 text-red-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  <activity.icon className="h-3 w-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">{activity.customer}</p>
                  <p className="text-xs text-slate-500">{activity.action}</p>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Geographic & Cohort Analysis */}
      <div className="grid grid-cols-2 gap-4">
        {/* Geographic Distribution */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Geographic Distribution</h3>
            <div className="flex items-center gap-2">
              <button className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">By Revenue</button>
              <button className="text-xs px-2 py-1 text-slate-600 hover:bg-slate-100 rounded">By Count</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-slate-200">
                  <th className="pb-2 font-medium text-slate-600">Region</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Customers</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Revenue</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Growth</th>
                </tr>
              </thead>
              <tbody>
                {geographicData.map((region, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 flex items-center gap-2">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      {region.region}
                    </td>
                    <td className="py-2 text-right">{region.customers.toLocaleString()}</td>
                    <td className="py-2 text-right font-medium">${(region.revenue / 1000000).toFixed(2)}M</td>
                    <td className="py-2 text-right">
                      <span className="text-green-600">{region.growth}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cohort Retention */}
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Cohort Retention Analysis</h3>
            <button className="text-xs text-blue-600 hover:underline">Full Report</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-slate-200">
                  <th className="pb-2 font-medium text-slate-600">Cohort</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Acquired</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Retained</th>
                  <th className="pb-2 font-medium text-slate-600 text-right">Retention</th>
                </tr>
              </thead>
              <tbody>
                {cohortData.map((cohort, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 flex items-center gap-2">
                      <Calendar className="h-3 w-3 text-slate-400" />
                      {cohort.month}
                    </td>
                    <td className="py-2 text-right">{cohort.acquired.toLocaleString()}</td>
                    <td className="py-2 text-right">{cohort.retained.toLocaleString()}</td>
                    <td className="py-2 text-right">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        cohort.retention >= 85 ? 'bg-green-100 text-green-700' :
                        cohort.retention >= 80 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {cohort.retention}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Customer Support Metrics */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Customer Support Performance</h3>
          <button className="text-xs text-blue-600 hover:underline">Support Dashboard</button>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {supportMetrics.map((metric, i) => (
            <div key={i} className="text-center p-3 bg-slate-50 rounded-lg">
              <div className="text-xl font-bold text-slate-900">{metric.value}</div>
              <div className="text-xs text-slate-500 mb-1">{metric.metric}</div>
              <span className={`text-xs ${metric.change > 0 && metric.status === 'good' ? 'text-green-600' : metric.change < 0 && metric.status === 'good' ? 'text-green-600' : 'text-yellow-600'}`}>
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tier Distribution */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Loyalty Tier Distribution</h3>
          <div className="flex items-center gap-2">
            <button className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded flex items-center gap-1">
              <PieChart className="h-3 w-3" /> Chart
            </button>
            <button className="text-xs px-2 py-1 text-slate-600 hover:bg-slate-100 rounded flex items-center gap-1">
              <BarChart3 className="h-3 w-3" /> Bar
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
            <Award className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <div className="text-2xl font-bold text-purple-900">{stats.platinum}</div>
            <div className="text-sm text-purple-700">Platinum Members</div>
            <div className="text-xs text-purple-500 mt-1">Top 5% by spend</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
            <Award className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
            <div className="text-2xl font-bold text-yellow-900">{stats.gold}</div>
            <div className="text-sm text-yellow-700">Gold Members</div>
            <div className="text-xs text-yellow-500 mt-1">Top 15% by spend</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
            <Award className="h-8 w-8 mx-auto mb-2 text-slate-600" />
            <div className="text-2xl font-bold text-slate-900">{stats.silver}</div>
            <div className="text-sm text-slate-700">Silver Members</div>
            <div className="text-xs text-slate-500 mt-1">Top 35% by spend</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
            <Award className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold text-orange-900">{stats.bronze}</div>
            <div className="text-sm text-orange-700">Bronze Members</div>
            <div className="text-xs text-orange-500 mt-1">Entry tier</div>
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition-colors ${
                showFilters ? 'bg-blue-100 text-blue-700' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter className="h-4 w-4" />
              Advanced Filters
              {showFilters && <XCircle className="h-4 w-4" />}
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 text-sm rounded-lg ${viewMode === 'table' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                Table
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3 py-1.5 text-sm rounded-lg ${viewMode === 'cards' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                Cards
              </button>
              <button
                onClick={() => setViewMode('analytics')}
                className={`px-3 py-1.5 text-sm rounded-lg ${viewMode === 'analytics' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                Analytics
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {selectedCustomers.length > 0 && (
              <div className="flex items-center gap-2 mr-4">
                <span className="text-sm text-slate-600">{selectedCustomers.length} selected</span>
                <button className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                  <Send className="h-3 w-3 inline mr-1" />Email
                </button>
                <button className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200">
                  <Tag className="h-3 w-3 inline mr-1" />Tag
                </button>
                <button className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200">
                  <Gift className="h-3 w-3 inline mr-1" />Reward
                </button>
                <button className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200">
                  <Trash2 className="h-3 w-3 inline mr-1" />Delete
                </button>
              </div>
            )}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search customers by name, email, phone, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-6 gap-4 pt-4 border-t border-slate-200">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Tiers</option>
              <option value="platinum">Platinum</option>
              <option value="gold">Gold</option>
              <option value="silver">Silver</option>
              <option value="bronze">Bronze</option>
            </select>
            <select
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Segments</option>
              <option value="champions">Champions</option>
              <option value="loyal">Loyal Customers</option>
              <option value="potential">Potential Loyalists</option>
              <option value="new">New Customers</option>
              <option value="atrisk">At Risk</option>
              <option value="dormant">Dormant</option>
            </select>
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Channels</option>
              <option value="organic">Organic Search</option>
              <option value="paid">Paid Ads</option>
              <option value="social">Social Media</option>
              <option value="referral">Referral</option>
              <option value="email">Email</option>
              <option value="direct">Direct</option>
            </select>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Regions</option>
              <option value="na">North America</option>
              <option value="eu">Europe</option>
              <option value="apac">Asia Pacific</option>
              <option value="latam">Latin America</option>
              <option value="mea">Middle East & Africa</option>
            </select>
            <button className="px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg">
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedCustomers.length === paginatedCustomers.length && paginatedCustomers.length > 0}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-300"
                />
              </th>
              <th className="text-left p-3 font-medium text-slate-600">
                <button onClick={() => handleSort('name')} className="flex items-center gap-1 hover:text-slate-900">
                  Customer <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-slate-600">Contact</th>
              <th className="text-left p-3 font-medium text-slate-600">
                <button onClick={() => handleSort('joined')} className="flex items-center gap-1 hover:text-slate-900">
                  Joined <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-slate-600">
                <button onClick={() => handleSort('orders')} className="flex items-center gap-1 hover:text-slate-900">
                  Orders <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-slate-600">
                <button onClick={() => handleSort('totalSpent')} className="flex items-center gap-1 hover:text-slate-900">
                  Total Spent <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="text-left p-3 font-medium text-slate-600">Tier</th>
              <th className="text-left p-3 font-medium text-slate-600">Health</th>
              <th className="text-left p-3 font-medium text-slate-600">Status</th>
              <th className="text-left p-3 font-medium text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCustomers.map((customer, index) => (
              <tr key={customer.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.includes(customer.id)}
                    onChange={() => toggleSelectCustomer(customer.id)}
                    className="rounded border-slate-300"
                  />
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{customer.name}</div>
                      <div className="text-xs text-slate-500">{customer.id}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="text-slate-600">{customer.email}</div>
                  <div className="text-xs text-slate-400">+1 (555) {String(Math.floor(Math.random() * 900) + 100)}-{String(Math.floor(Math.random() * 9000) + 1000)}</div>
                </td>
                <td className="p-3">
                  <div className="text-slate-600">{customer.joined}</div>
                  <div className="text-xs text-slate-400">{Math.floor(Math.random() * 365) + 30} days ago</div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <ShoppingCart className="h-4 w-4 text-slate-400" />
                    <span className="font-medium">{customer.orders}</span>
                  </div>
                  <div className="text-xs text-slate-400">Last: {Math.floor(Math.random() * 30) + 1}d ago</div>
                </td>
                <td className="p-3">
                  <div className="font-medium text-slate-900">${customer.totalSpent.toLocaleString()}</div>
                  <div className="text-xs text-slate-400">~${Math.floor(customer.totalSpent / customer.orders)}/order</div>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getTierColor(customer.tier)}`}>
                    {customer.tier}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    {index % 5 === 0 ? (
                      <><AlertTriangle className="h-4 w-4 text-yellow-500" /><span className="text-xs text-yellow-600">At Risk</span></>
                    ) : index % 3 === 0 ? (
                      <><Heart className="h-4 w-4 text-green-500" /><span className="text-xs text-green-600">Healthy</span></>
                    ) : (
                      <><Activity className="h-4 w-4 text-blue-500" /><span className="text-xs text-blue-600">Active</span></>
                    )}
                  </div>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-slate-100 rounded" title="View Profile"><Eye className="h-4 w-4 text-slate-500" /></button>
                    <button className="p-1.5 hover:bg-slate-100 rounded" title="Edit"><Edit className="h-4 w-4 text-slate-500" /></button>
                    <button className="p-1.5 hover:bg-slate-100 rounded" title="Send Email"><Mail className="h-4 w-4 text-slate-500" /></button>
                    <button className="p-1.5 hover:bg-slate-100 rounded" title="More Actions"><MoreHorizontal className="h-4 w-4 text-slate-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-slate-200 bg-slate-50">
          <div className="text-sm text-slate-500">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredCustomers.length)} of {filteredCustomers.length} customers
          </div>
          <div className="flex items-center gap-2">
            <select className="px-2 py-1 text-sm border border-slate-200 rounded">
              <option>10 per page</option>
              <option>25 per page</option>
              <option>50 per page</option>
              <option>100 per page</option>
            </select>
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50"
            >
              First
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
              if (page > totalPages) return null;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    currentPage === page ? 'bg-blue-600 text-white' : 'border border-slate-200 hover:bg-white'
                  }`}
                >
                  {page}
                </button>
              );
            })}
            {totalPages > 5 && <span className="px-2">...</span>}
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50"
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
