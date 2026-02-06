'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Upload,
  Plus,
  AlertTriangle,
  CheckCircle,
  Package,
  Truck,
  Warehouse,
  BarChart3,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  ArrowUpDown,
  Eye,
  Edit,
  MoreHorizontal,
  MapPin,
  Clock,
  Box,
  Layers,
  AlertCircle,
} from 'lucide-react';

const inventoryItems = [
  { sku: 'MBP16-M3MAX-48-1TB', name: 'MacBook Pro 16" M3 Max', warehouse: 'NYC-01', location: 'A-12-3', inStock: 89, reserved: 12, available: 77, incoming: 50, reorderPoint: 25, status: 'In Stock', lastUpdated: '2 min ago' },
  { sku: 'IP15PM-256-NAT', name: 'iPhone 15 Pro Max', warehouse: 'NYC-01', location: 'B-08-2', inStock: 234, reserved: 45, available: 189, incoming: 100, reorderPoint: 50, status: 'In Stock', lastUpdated: '5 min ago' },
  { sku: 'IPADP-129-256-SG', name: 'iPad Pro 12.9"', warehouse: 'LA-02', location: 'C-15-1', inStock: 156, reserved: 23, available: 133, incoming: 0, reorderPoint: 40, status: 'In Stock', lastUpdated: '12 min ago' },
  { sku: 'APP2-USB-C', name: 'AirPods Pro 2', warehouse: 'NYC-01', location: 'D-03-4', inStock: 412, reserved: 67, available: 345, incoming: 200, reorderPoint: 100, status: 'In Stock', lastUpdated: '8 min ago' },
  { sku: 'AWU2-49-TI', name: 'Apple Watch Ultra 2', warehouse: 'CHI-01', location: 'E-22-1', inStock: 23, reserved: 15, available: 8, incoming: 50, reorderPoint: 30, status: 'Low Stock', lastUpdated: '15 min ago' },
  { sku: 'MK-TOUCH-BLK', name: 'Magic Keyboard', warehouse: 'LA-02', location: 'F-11-2', inStock: 321, reserved: 28, available: 293, incoming: 0, reorderPoint: 75, status: 'In Stock', lastUpdated: '20 min ago' },
  { sku: 'SD-27-5K-STD', name: 'Studio Display', warehouse: 'NYC-01', location: 'G-01-1', inStock: 0, reserved: 0, available: 0, incoming: 25, reorderPoint: 15, status: 'Out of Stock', lastUpdated: '1 hour ago' },
  { sku: 'HPM-WHT', name: 'HomePod mini', warehouse: 'CHI-01', location: 'H-18-3', inStock: 567, reserved: 34, available: 533, incoming: 0, reorderPoint: 150, status: 'In Stock', lastUpdated: '30 min ago' },
  { sku: 'MMINI-M2-8-256', name: 'Mac mini M2', warehouse: 'LA-02', location: 'I-07-2', inStock: 12, reserved: 8, available: 4, incoming: 30, reorderPoint: 20, status: 'Low Stock', lastUpdated: '45 min ago' },
  { sku: 'AT-4PK', name: 'AirTag 4-Pack', warehouse: 'NYC-01', location: 'J-25-1', inStock: 892, reserved: 123, available: 769, incoming: 500, reorderPoint: 200, status: 'In Stock', lastUpdated: '1 min ago' },
];

const warehouses = [
  { id: 'NYC-01', name: 'New York Warehouse', address: '123 Industrial Blvd, Brooklyn, NY', products: 1234, capacity: '78%', status: 'Active' },
  { id: 'LA-02', name: 'Los Angeles Warehouse', address: '456 Commerce St, Los Angeles, CA', products: 892, capacity: '65%', status: 'Active' },
  { id: 'CHI-01', name: 'Chicago Warehouse', address: '789 Distribution Ave, Chicago, IL', products: 567, capacity: '52%', status: 'Active' },
];

const incomingShipments = [
  { id: 'SHP-7842', supplier: 'Apple Inc.', items: 12, units: 350, eta: '2024-01-18', status: 'In Transit' },
  { id: 'SHP-7841', supplier: 'Apple Inc.', items: 8, units: 200, eta: '2024-01-20', status: 'Processing' },
  { id: 'SHP-7840', supplier: 'Tech Distributors', items: 24, units: 1200, eta: '2024-01-22', status: 'Confirmed' },
];

export default function InventoryPage() {
  const [showFilters, setShowFilters] = useState(true);
  const [selectedWarehouse, setSelectedWarehouse] = useState('all');

  const statusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return 'bg-green-100 text-green-700';
      case 'Low Stock': return 'bg-yellow-100 text-yellow-700';
      case 'Out of Stock': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-4">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-sm text-slate-500">Track stock levels across all warehouses</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">
            <RefreshCw className="h-4 w-4" />
            Sync
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Add Stock
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-4 mb-4">
        {[
          { label: 'Total SKUs', value: '2,341', icon: Package, color: 'blue' },
          { label: 'In Stock', value: '2,156', icon: CheckCircle, color: 'green' },
          { label: 'Low Stock', value: '89', icon: AlertTriangle, color: 'yellow' },
          { label: 'Out of Stock', value: '96', icon: AlertCircle, color: 'red' },
          { label: 'Total Units', value: '124,567', icon: Box, color: 'purple' },
          { label: 'Incoming', value: '1,750', icon: Truck, color: 'indigo' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <stat.icon className={`h-4 w-4 text-${stat.color}-600 mb-1`} />
            <div className="text-lg font-bold text-slate-900">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Warehouses Overview */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {warehouses.map((wh) => (
          <div key={wh.id} className="bg-white rounded-lg border border-slate-200 p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-medium text-slate-900">{wh.name}</div>
                <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" />
                  {wh.address}
                </div>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">{wh.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-slate-500">Products</div>
                <div className="font-medium text-slate-900">{wh.products.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-slate-500">Capacity</div>
                <div className="font-medium text-slate-900">{wh.capacity}</div>
              </div>
            </div>
            <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: wh.capacity }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Inventory Table */}
        <div className="col-span-2 bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by SKU, name, or location..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm"
                />
              </div>
              <select
                value={selectedWarehouse}
                onChange={(e) => setSelectedWarehouse(e.target.value)}
                className="text-sm border border-slate-200 rounded-lg px-3 py-2"
              >
                <option value="all">All Warehouses</option>
                {warehouses.map(wh => (
                  <option key={wh.id} value={wh.id}>{wh.name}</option>
                ))}
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-3 py-2 text-sm border rounded-lg ${
                  showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200'
                }`}
              >
                <Filter className="h-4 w-4" />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Status</label>
                  <select className="w-full text-sm border border-slate-200 rounded px-2 py-1.5">
                    <option>All Status</option>
                    <option>In Stock</option>
                    <option>Low Stock</option>
                    <option>Out of Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
                  <select className="w-full text-sm border border-slate-200 rounded px-2 py-1.5">
                    <option>All Categories</option>
                    <option>Electronics</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Sort By</label>
                  <select className="w-full text-sm border border-slate-200 rounded px-2 py-1.5">
                    <option>Stock Level</option>
                    <option>SKU</option>
                    <option>Name</option>
                    <option>Last Updated</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Alerts Only</label>
                  <select className="w-full text-sm border border-slate-200 rounded px-2 py-1.5">
                    <option>Show All</option>
                    <option>Low Stock Alerts</option>
                    <option>Reorder Required</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-3 font-medium text-slate-600">Product</th>
                <th className="text-left p-3 font-medium text-slate-600">Location</th>
                <th className="text-right p-3 font-medium text-slate-600">In Stock</th>
                <th className="text-right p-3 font-medium text-slate-600">Reserved</th>
                <th className="text-right p-3 font-medium text-slate-600">Available</th>
                <th className="text-right p-3 font-medium text-slate-600">Incoming</th>
                <th className="text-left p-3 font-medium text-slate-600">Status</th>
                <th className="text-left p-3 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => (
                <tr key={item.sku} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-3">
                    <div className="font-medium text-slate-900">{item.name}</div>
                    <div className="text-xs text-slate-500 font-mono">{item.sku}</div>
                  </td>
                  <td className="p-3">
                    <div className="text-slate-600">{item.warehouse}</div>
                    <div className="text-xs text-slate-400">{item.location}</div>
                  </td>
                  <td className="p-3 text-right font-medium text-slate-900">{item.inStock}</td>
                  <td className="p-3 text-right text-slate-600">{item.reserved}</td>
                  <td className="p-3 text-right font-medium text-slate-900">{item.available}</td>
                  <td className="p-3 text-right text-blue-600">{item.incoming > 0 ? `+${item.incoming}` : '-'}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-slate-100 rounded"><Edit className="h-4 w-4 text-slate-500" /></button>
                      <button className="p-1.5 hover:bg-slate-100 rounded"><MoreHorizontal className="h-4 w-4 text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm text-slate-600">Showing 1-10 of 2,341 items</span>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">Previous</button>
              <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">2</button>
              <button className="px-3 py-1.5 text-sm border border-slate-200 rounded hover:bg-slate-50">Next</button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Alerts */}
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              Stock Alerts
            </h3>
            <div className="space-y-2">
              {inventoryItems.filter(i => i.status !== 'In Stock').map((item) => (
                <div key={item.sku} className="p-2 bg-slate-50 rounded text-sm">
                  <div className="font-medium text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-500">
                    {item.status === 'Out of Stock' ? 'Needs restock' : `Only ${item.available} available`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incoming Shipments */}
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <Truck className="h-4 w-4 text-blue-600" />
              Incoming Shipments
            </h3>
            <div className="space-y-3">
              {incomingShipments.map((shipment) => (
                <div key={shipment.id} className="p-3 border border-slate-200 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-slate-900">{shipment.id}</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{shipment.status}</span>
                  </div>
                  <div className="text-sm text-slate-600">{shipment.supplier}</div>
                  <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
                    <span>{shipment.items} items • {shipment.units} units</span>
                    <span>ETA: {shipment.eta}</span>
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
