'use client';

import { useState } from 'react';
import {
  Settings,
  User,
  Building,
  CreditCard,
  Bell,
  Shield,
  Globe,
  Palette,
  Mail,
  Key,
  Lock,
  Smartphone,
  Monitor,
  Database,
  Cloud,
  Webhook,
  Code,
  FileText,
  Users,
  Truck,
  Package,
  DollarSign,
  Percent,
  MapPin,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ChevronRight,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Plus,
  Eye,
  EyeOff,
} from 'lucide-react';

const settingsSections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'company', label: 'Company', icon: Building },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'localization', label: 'Localization', icon: Globe },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'integrations', label: 'Integrations', icon: Webhook },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'taxes', label: 'Taxes', icon: Percent },
  { id: 'payments', label: 'Payments', icon: DollarSign },
];

const teamMembers = [
  { name: 'John Doe', email: 'john@company.com', role: 'Admin', status: 'Active', lastActive: '2 min ago' },
  { name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Manager', status: 'Active', lastActive: '1 hour ago' },
  { name: 'Mike Davis', email: 'mike@company.com', role: 'Editor', status: 'Active', lastActive: '3 hours ago' },
  { name: 'Emily Brown', email: 'emily@company.com', role: 'Viewer', status: 'Invited', lastActive: 'Never' },
];

const apiKeys = [
  { name: 'Production API Key', key: 'sk_live_****************************1234', created: '2024-01-01', lastUsed: '2 min ago', status: 'Active' },
  { name: 'Development API Key', key: 'sk_test_****************************5678', created: '2024-01-05', lastUsed: '1 hour ago', status: 'Active' },
  { name: 'Legacy API Key', key: 'sk_live_****************************9012', created: '2023-06-15', lastUsed: '30 days ago', status: 'Deprecated' },
];

const integrations = [
  { name: 'Stripe', description: 'Payment processing', status: 'Connected', icon: '💳' },
  { name: 'Shopify', description: 'E-commerce platform', status: 'Connected', icon: '🛒' },
  { name: 'Mailchimp', description: 'Email marketing', status: 'Connected', icon: '📧' },
  { name: 'Google Analytics', description: 'Website analytics', status: 'Connected', icon: '📊' },
  { name: 'Slack', description: 'Team communication', status: 'Disconnected', icon: '💬' },
  { name: 'Zapier', description: 'Automation', status: 'Disconnected', icon: '⚡' },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');
  const [showApiKey, setShowApiKey] = useState<string | null>(null);

  return (
    <div className="p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-500">Manage your account and store preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export Settings
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Settings Navigation */}
        <div className="w-56 shrink-0">
          <div className="bg-white rounded-lg border border-slate-200 p-2">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                  activeSection === section.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <section.icon className="h-4 w-4" />
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 space-y-4">
          {/* Profile Settings */}
          {activeSection === 'profile' && (
            <>
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-medium text-slate-900 mb-4">Profile Information</h2>
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      JD
                    </div>
                    <button className="mt-2 text-sm text-blue-600 hover:underline w-full text-center">Change</button>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                      <input type="text" defaultValue="John" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                      <input type="text" defaultValue="Doe" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" defaultValue="john@company.com" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
                      <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="Tell us about yourself..."></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-medium text-slate-900 mb-4">Team Members</h2>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left pb-3 font-medium text-slate-600">Member</th>
                      <th className="text-left pb-3 font-medium text-slate-600">Role</th>
                      <th className="text-left pb-3 font-medium text-slate-600">Status</th>
                      <th className="text-left pb-3 font-medium text-slate-600">Last Active</th>
                      <th className="text-left pb-3 font-medium text-slate-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((member, i) => (
                      <tr key={i} className="border-b border-slate-100">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-xs font-medium">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div className="font-medium text-slate-900">{member.name}</div>
                              <div className="text-xs text-slate-500">{member.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <select className="text-sm border border-slate-200 rounded px-2 py-1">
                            <option selected={member.role === 'Admin'}>Admin</option>
                            <option selected={member.role === 'Manager'}>Manager</option>
                            <option selected={member.role === 'Editor'}>Editor</option>
                            <option selected={member.role === 'Viewer'}>Viewer</option>
                          </select>
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {member.status}
                          </span>
                        </td>
                        <td className="py-3 text-slate-500">{member.lastActive}</td>
                        <td className="py-3">
                          <button className="text-red-600 hover:underline text-sm">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="mt-4 flex items-center gap-2 text-sm text-blue-600 hover:underline">
                  <Plus className="h-4 w-4" />
                  Invite Team Member
                </button>
              </div>
            </>
          )}

          {/* Security Settings */}
          {activeSection === 'security' && (
            <>
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-medium text-slate-900 mb-4">Password</h2>
                <div className="grid grid-cols-2 gap-4 max-w-xl">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                    <input type="password" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                    <input type="password" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                    <input type="password" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                  </div>
                </div>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                  Update Password
                </button>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-medium text-slate-900 mb-4">Two-Factor Authentication</h2>
                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="font-medium text-green-800">2FA is enabled</div>
                      <div className="text-sm text-green-600">Your account is protected with authenticator app</div>
                    </div>
                  </div>
                  <button className="text-sm text-green-700 hover:underline">Manage</button>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-medium text-slate-900 mb-4">Active Sessions</h2>
                <div className="space-y-3">
                  {[
                    { device: 'MacBook Pro - Chrome', location: 'New York, US', ip: '192.168.1.1', current: true },
                    { device: 'iPhone 15 - Safari', location: 'New York, US', ip: '192.168.1.2', current: false },
                    { device: 'Windows PC - Firefox', location: 'Los Angeles, US', ip: '10.0.0.1', current: false },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Monitor className="h-5 w-5 text-slate-400" />
                        <div>
                          <div className="font-medium text-slate-900 flex items-center gap-2">
                            {session.device}
                            {session.current && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Current</span>}
                          </div>
                          <div className="text-xs text-slate-500">{session.location} • {session.ip}</div>
                        </div>
                      </div>
                      {!session.current && (
                        <button className="text-sm text-red-600 hover:underline">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-sm text-red-600 hover:underline">Revoke All Other Sessions</button>
              </div>
            </>
          )}

          {/* Notifications Settings */}
          {activeSection === 'notifications' && (
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h2 className="text-lg font-medium text-slate-900 mb-4">Notification Preferences</h2>
              <div className="space-y-6">
                {[
                  { category: 'Orders', items: ['New order received', 'Order shipped', 'Order delivered', 'Order cancelled', 'Payment failed'] },
                  { category: 'Inventory', items: ['Low stock alert', 'Out of stock', 'Inventory updated', 'New product added'] },
                  { category: 'Customers', items: ['New customer signup', 'Customer review', 'Support ticket', 'Customer feedback'] },
                  { category: 'Reports', items: ['Daily summary', 'Weekly report', 'Monthly analytics', 'Performance alerts'] },
                ].map((group, i) => (
                  <div key={i}>
                    <h3 className="font-medium text-slate-900 mb-3">{group.category}</h3>
                    <div className="space-y-2">
                      {group.items.map((item, j) => (
                        <div key={j} className="flex items-center justify-between py-2 border-b border-slate-100">
                          <span className="text-sm text-slate-600">{item}</span>
                          <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                              Email
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                              Push
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                              <input type="checkbox" className="rounded border-slate-300" />
                              SMS
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* API Keys */}
          {activeSection === 'api' && (
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-slate-900">API Keys</h2>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Plus className="h-4 w-4" />
                  Generate New Key
                </button>
              </div>
              <div className="space-y-3">
                {apiKeys.map((key, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div>
                      <div className="font-medium text-slate-900 flex items-center gap-2">
                        {key.name}
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          key.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {key.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-mono">
                          {showApiKey === key.name ? 'sk_live_abc123xyz456...' : key.key}
                        </code>
                        <button
                          onClick={() => setShowApiKey(showApiKey === key.name ? null : key.name)}
                          className="p-1 hover:bg-slate-100 rounded"
                        >
                          {showApiKey === key.name ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">Created {key.created} • Last used {key.lastUsed}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="text-sm text-slate-600 hover:underline">Regenerate</button>
                      <button className="text-sm text-red-600 hover:underline">Revoke</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Integrations */}
          {activeSection === 'integrations' && (
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h2 className="text-lg font-medium text-slate-900 mb-4">Connected Services</h2>
              <div className="grid grid-cols-2 gap-4">
                {integrations.map((integration, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{integration.icon}</span>
                      <div>
                        <div className="font-medium text-slate-900">{integration.name}</div>
                        <div className="text-sm text-slate-500">{integration.description}</div>
                      </div>
                    </div>
                    {integration.status === 'Connected' ? (
                      <button className="text-sm text-red-600 hover:underline">Disconnect</button>
                    ) : (
                      <button className="text-sm text-blue-600 hover:underline">Connect</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Default/Other Sections */}
          {!['profile', 'security', 'notifications', 'api', 'integrations'].includes(activeSection) && (
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h2 className="text-lg font-medium text-slate-900 mb-4 capitalize">{activeSection} Settings</h2>
              <p className="text-slate-500">Settings content for {activeSection}...</p>
              <div className="mt-4 space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div>
                      <div className="font-medium text-slate-900">Setting Option {i}</div>
                      <div className="text-sm text-slate-500">Description for setting option {i}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={i % 2 === 0} />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
