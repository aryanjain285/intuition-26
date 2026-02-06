'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  Bell,
  Search,
  ChevronDown,
  RefreshCw,
  Download,
  Upload,
  Menu,
  HelpCircle,
  Boxes,
  Zap,
  Globe,
  Activity,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const notifications = [
  { type: 'alert', message: 'Low stock alert: iPhone 15 Pro (23 units left)', time: '2 min ago' },
  { type: 'success', message: 'Order #7842 delivered successfully', time: '5 min ago' },
  { type: 'warning', message: 'Payment failed for Order #7845', time: '12 min ago' },
  { type: 'info', message: 'New customer registered: Alex Thompson', time: '18 min ago' },
  { type: 'alert', message: 'Server response time increased by 23%', time: '25 min ago' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dateRange, setDateRange] = useState('7d');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', badge: null },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '/dashboard/orders', badge: '156' },
    { id: 'products', label: 'Products', icon: Package, href: '/dashboard/products', badge: '12' },
    { id: 'customers', label: 'Customers', icon: Users, href: '/dashboard/customers', badge: null },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/dashboard/analytics', badge: null },
    { id: 'inventory', label: 'Inventory', icon: Boxes, href: '/dashboard/inventory', badge: '!' },
  ];

  const systemNavItems = [
    { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings', badge: null },
  ];

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Complex Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-slate-900 text-white transition-all duration-300 flex flex-col fixed h-screen z-40`}>
        <div className="h-14 flex items-center justify-between px-4 border-b border-slate-700">
          {sidebarOpen && <span className="font-bold text-lg">ShopAdmin Pro</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 hover:bg-slate-700 rounded">
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          {/* Main Navigation */}
          <div className="px-3 mb-2">
            {sidebarOpen && <div className="text-xs text-slate-500 uppercase tracking-wider mb-2 px-2">Main</div>}
            {mainNavItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors mb-0.5 ${
                  isActive(item.href)
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className={`text-xs px-1.5 py-0.5 rounded ${
                        item.badge === '!' ? 'bg-red-500 text-white' : 'bg-slate-600 text-slate-200'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            ))}
          </div>

          {/* System Navigation */}
          <div className="px-3 pt-2 border-t border-slate-700">
            {sidebarOpen && <div className="text-xs text-slate-500 uppercase tracking-wider mb-2 px-2">System</div>}
            {systemNavItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors mb-0.5 ${
                  isActive(item.href)
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && <span className="flex-1 text-left">{item.label}</span>}
              </Link>
            ))}
          </div>
        </nav>

        {/* Quick Actions */}
        {sidebarOpen && (
          <div className="p-3 border-t border-slate-700">
            <div className="text-xs text-slate-500 mb-2">Quick Actions</div>
            <div className="grid grid-cols-2 gap-2">
              <button className="p-2 bg-slate-800 rounded text-xs hover:bg-slate-700 flex flex-col items-center gap-1">
                <Upload className="h-4 w-4" />
                Import
              </button>
              <button className="p-2 bg-slate-800 rounded text-xs hover:bg-slate-700 flex flex-col items-center gap-1">
                <Download className="h-4 w-4" />
                Export
              </button>
              <button className="p-2 bg-slate-800 rounded text-xs hover:bg-slate-700 flex flex-col items-center gap-1">
                <RefreshCw className="h-4 w-4" />
                Sync
              </button>
              <button className="p-2 bg-slate-800 rounded text-xs hover:bg-slate-700 flex flex-col items-center gap-1">
                <Zap className="h-4 w-4" />
                Automate
              </button>
            </div>
          </div>
        )}

        {/* User Info */}
        {sidebarOpen && (
          <div className="p-3 border-t border-slate-700">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm font-medium">
                JD
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">John Doe</div>
                <div className="text-xs text-slate-400 truncate">Admin</div>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 overflow-x-hidden`}>
        {/* Complex Header */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders, products, customers..."
                className="pl-10 pr-4 py-1.5 w-80 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">⌘K</kbd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="1d">Today</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
              <option value="custom">Custom Range</option>
            </select>

            <button className="p-2 hover:bg-slate-100 rounded-lg">
              <RefreshCw className="h-4 w-4 text-slate-600" />
            </button>

            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg relative"
            >
              <Bell className="h-4 w-4 text-slate-600" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            <button className="p-2 hover:bg-slate-100 rounded-lg">
              <HelpCircle className="h-4 w-4 text-slate-600" />
            </button>

            <div className="h-6 w-px bg-slate-200"></div>

            <div className="flex items-center gap-2 text-sm">
              <Globe className="h-4 w-4 text-slate-400" />
              <span className="text-slate-600">EN</span>
            </div>

            <div className="flex items-center gap-1 text-sm">
              <Activity className="h-4 w-4 text-green-500" />
              <span className="text-slate-600">Live</span>
            </div>
          </div>
        </header>

        {/* Notifications Dropdown */}
        {notificationsOpen && (
          <div className="absolute top-14 right-4 w-80 bg-white rounded-lg shadow-xl border border-slate-200 z-50">
            <div className="p-3 border-b border-slate-200 flex items-center justify-between">
              <span className="font-medium text-sm">Notifications</span>
              <button className="text-xs text-blue-600 hover:underline">Mark all read</button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notif, i) => (
                <div key={i} className="p-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <div className="flex items-start gap-2">
                    {notif.type === 'alert' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />}
                    {notif.type === 'success' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                    {notif.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                    {notif.type === 'info' && <Bell className="h-4 w-4 text-blue-500 mt-0.5" />}
                    <div className="flex-1">
                      <p className="text-sm text-slate-700">{notif.message}</p>
                      <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Page Content */}
        {children}

        {/* Floating "Try Accessible Agent" Button */}
        <Link
          href="/ai"
          className="fixed bottom-6 right-6 flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-2xl shadow-2xl hover:shadow-rose-500/30 hover:scale-105 transition-all duration-300 group z-50"
        >
          <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-xl backdrop-blur-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="pr-2">
            <div className="text-sm font-semibold">Feeling Overwhelmed?</div>
            <div className="text-xs text-white/80">Try our Accessible AI Agent</div>
          </div>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </main>
    </div>
  );
}
