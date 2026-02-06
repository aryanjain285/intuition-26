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
  Plus,
  Filter,
  RefreshCw,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Star,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Tag,
  Layers,
  Settings,
  Upload,
  Trash2,
  Copy,
  Archive,
  Image,
  Grid,
  List,
  Award,
  Box,
} from 'lucide-react';

import productsData from '@/data/products.json';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<'name' | 'price' | 'stock' | 'rating'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const itemsPerPage = 8;

  const categories = useMemo(() => [...new Set(productsData.map(p => p.category))], []);

  const filteredProducts = useMemo(() => {
    let filtered = [...productsData];
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.id.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }
    if (categoryFilter !== 'all') filtered = filtered.filter(product => product.category === categoryFilter);
    if (statusFilter !== 'all') filtered = filtered.filter(product => product.status === statusFilter);
    if (stockFilter !== 'all') {
      if (stockFilter === 'in-stock') filtered = filtered.filter(product => product.stock > 50);
      if (stockFilter === 'low-stock') filtered = filtered.filter(product => product.stock > 0 && product.stock <= 50);
      if (stockFilter === 'out-of-stock') filtered = filtered.filter(product => product.stock === 0);
    }
    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'name') comparison = a.name.localeCompare(b.name);
      if (sortField === 'price') comparison = a.price - b.price;
      if (sortField === 'stock') comparison = a.stock - b.stock;
      if (sortField === 'rating') comparison = a.rating - b.rating;
      return sortDirection === 'desc' ? -comparison : comparison;
    });
    return filtered;
  }, [searchQuery, categoryFilter, statusFilter, stockFilter, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = useMemo(() => {
    const total = productsData.length;
    const active = productsData.filter(p => p.status === 'active').length;
    const inactive = productsData.filter(p => p.status === 'inactive').length;
    const inStock = productsData.filter(p => p.stock > 50).length;
    const lowStock = productsData.filter(p => p.stock > 0 && p.stock <= 50).length;
    const outOfStock = productsData.filter(p => p.stock === 0).length;
    const totalValue = productsData.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const avgPrice = productsData.reduce((sum, p) => sum + p.price, 0) / total;
    const avgRating = productsData.reduce((sum, p) => sum + p.rating, 0) / total;
    const totalStock = productsData.reduce((sum, p) => sum + p.stock, 0);
    const categoryBreakdown = categories.map(cat => ({
      name: cat,
      count: productsData.filter(p => p.category === cat).length,
      value: productsData.filter(p => p.category === cat).reduce((s, p) => s + (p.price * p.stock), 0),
    }));
    return { total, active, inactive, inStock, lowStock, outOfStock, totalValue, avgPrice, avgRating, totalStock, categoryBreakdown, topRated: productsData.filter(p => p.rating >= 4.5).length, needsReview: productsData.filter(p => p.rating < 3.5).length };
  }, [categories]);

  const topPerformers = useMemo(() => [...productsData].sort((a, b) => b.rating - a.rating).slice(0, 5).map(p => ({ ...p, sales: Math.floor(Math.random() * 500 + 100), revenue: `$${(Math.random() * 10000 + 2000).toFixed(0)}` })), []);
  const priceTiers = [
    { tier: 'Budget ($0-50)', count: productsData.filter(p => p.price <= 50).length, percentage: 15 },
    { tier: 'Mid-Range ($50-200)', count: productsData.filter(p => p.price > 50 && p.price <= 200).length, percentage: 35 },
    { tier: 'Premium ($200-500)', count: productsData.filter(p => p.price > 200 && p.price <= 500).length, percentage: 30 },
    { tier: 'Luxury ($500+)', count: productsData.filter(p => p.price > 500).length, percentage: 20 },
  ];
  const inventoryAlerts = productsData.filter(p => p.stock <= 30).sort((a, b) => a.stock - b.stock).slice(0, 5);

  const getStockColor = (stock: number) => stock === 0 ? 'text-red-600 bg-red-50' : stock <= 50 ? 'text-yellow-600 bg-yellow-50' : 'text-green-600 bg-green-50';
  const handleSort = (field: typeof sortField) => { if (sortField === field) setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc'); else { setSortField(field); setSortDirection('asc'); } };
  const toggleSelectProduct = (productId: string) => setSelectedProducts(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Product Catalog</h1>
          <p className="text-xs text-slate-500">Manage inventory, pricing, and product details • {stats.total} products</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Upload className="h-3 w-3" />Import</button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"><Download className="h-3 w-3" />Export</button>
          <button className="flex items-center gap-1 px-2 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700"><Plus className="h-3 w-3" />Add Product</button>
          <div className="flex items-center border border-slate-200 rounded-lg">
            <button onClick={() => setViewMode('table')} className={`p-1.5 ${viewMode === 'table' ? 'bg-slate-100' : ''}`}><List className="h-4 w-4 text-slate-500" /></button>
            <button onClick={() => setViewMode('grid')} className={`p-1.5 ${viewMode === 'grid' ? 'bg-slate-100' : ''}`}><Grid className="h-4 w-4 text-slate-500" /></button>
          </div>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg"><RefreshCw className="h-4 w-4 text-slate-500" /></button>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg"><Settings className="h-4 w-4 text-slate-500" /></button>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {[
          { label: 'Total Products', value: stats.total, icon: Package, change: '+24', trend: 'up', color: 'blue' },
          { label: 'Active', value: stats.active, icon: CheckCircle, change: '+12', trend: 'up', color: 'green' },
          { label: 'Inactive', value: stats.inactive, icon: XCircle, change: '-3', trend: 'up', color: 'slate' },
          { label: 'In Stock', value: stats.inStock, icon: Box, change: '+8', trend: 'up', color: 'emerald' },
          { label: 'Low Stock', value: stats.lowStock, icon: AlertTriangle, change: '+5', trend: 'down', color: 'yellow' },
          { label: 'Out of Stock', value: stats.outOfStock, icon: XCircle, change: '-2', trend: 'up', color: 'red' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-start justify-between mb-1">
              <stat.icon className={`h-4 w-4 text-${stat.color}-600`} />
              <span className={`text-[10px] flex items-center gap-0.5 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{stat.change}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-6 gap-3">
        {[
          { label: 'Inventory Value', value: `$${(stats.totalValue / 1000).toFixed(0)}K`, icon: DollarSign, change: '+18.5%', trend: 'up' },
          { label: 'Avg Price', value: `$${stats.avgPrice.toFixed(0)}`, icon: Tag, change: '+$12', trend: 'up' },
          { label: 'Avg Rating', value: stats.avgRating.toFixed(1), icon: Star, change: '+0.2', trend: 'up' },
          { label: 'Total Stock', value: stats.totalStock.toLocaleString(), icon: Layers, change: '+342', trend: 'up' },
          { label: 'Top Rated (4.5+)', value: stats.topRated, icon: Award, change: '+4', trend: 'up' },
          { label: 'Needs Review', value: stats.needsReview, icon: AlertTriangle, change: '-2', trend: 'up' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-start justify-between mb-1">
              <stat.icon className="h-4 w-4 text-slate-600" />
              <span className={`text-[10px] flex items-center gap-0.5 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{stat.change}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-[10px] text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900 text-sm mb-3">Products by Category</h3>
          <div className="grid grid-cols-2 gap-2">
            {stats.categoryBreakdown.map((cat, i) => (
              <div key={i} className="p-2 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                  <span className="text-xs text-slate-500">{cat.count}</span>
                </div>
                <div className="h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${(cat.count / stats.total) * 100}%` }}></div></div>
                <div className="text-[10px] text-slate-400 mt-1">${(cat.value / 1000).toFixed(1)}K value</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900 text-sm mb-3">Price Distribution</h3>
          <div className="space-y-2">
            {priceTiers.map((tier, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-32 text-xs text-slate-600">{tier.tier}</div>
                <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${i === 0 ? 'bg-green-500' : i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-purple-500' : 'bg-orange-500'}`} style={{ width: `${tier.percentage}%` }}></div>
                </div>
                <div className="w-12 text-xs text-right font-medium">{tier.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input type="text" placeholder="Search by product name, SKU, category, brand..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs">
            <option value="all">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs">
            <option value="all">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option><option value="draft">Draft</option>
          </select>
          <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs">
            <option value="all">All Stock</option><option value="in-stock">In Stock</option><option value="low-stock">Low Stock</option><option value="out-of-stock">Out of Stock</option>
          </select>
          <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-xs">
            <option value="all">All Prices</option><option value="0-50">$0 - $50</option><option value="50-200">$50 - $200</option><option value="200-500">$200 - $500</option><option value="500+">$500+</option>
          </select>
          <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} className={`flex items-center gap-1 px-3 py-2 text-xs border rounded-lg ${showAdvancedFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-200 text-slate-600'}`}><Filter className="h-3 w-3" />More</button>
        </div>
        {showAdvancedFilters && (
          <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-6 gap-3">
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs"><option>All Brands</option><option>Apple</option><option>Samsung</option><option>Sony</option></select>
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs"><option>All Ratings</option><option>4+ Stars</option><option>3+ Stars</option><option>2+ Stars</option></select>
            <select className="px-2 py-1.5 border border-slate-200 rounded text-xs"><option>All Suppliers</option><option>Supplier A</option><option>Supplier B</option></select>
            <input type="text" placeholder="Min Price" className="px-2 py-1.5 border border-slate-200 rounded text-xs" />
            <input type="text" placeholder="Max Price" className="px-2 py-1.5 border border-slate-200 rounded text-xs" />
            <button className="px-2 py-1.5 bg-slate-100 text-slate-600 rounded text-xs hover:bg-slate-200">Reset All</button>
          </div>
        )}
      </div>

      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
          <span className="text-sm text-blue-700">{selectedProducts.length} products selected</span>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700"><Edit className="h-3 w-3" /> Bulk Edit</button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700"><Tag className="h-3 w-3" /> Update Pricing</button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-blue-200 rounded text-blue-700"><Archive className="h-3 w-3" /> Archive</button>
            <button className="flex items-center gap-1 px-2 py-1 text-xs bg-white border border-red-200 rounded text-red-700"><Trash2 className="h-3 w-3" /> Delete</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-3 bg-white rounded-lg border border-slate-200 overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-2 text-left"><input type="checkbox" className="rounded" /></th>
                <th className="text-left p-2 font-medium text-slate-600">Product</th>
                <th className="text-left p-2 font-medium text-slate-600">SKU</th>
                <th className="text-left p-2 font-medium text-slate-600">Category</th>
                <th className="text-left p-2 font-medium text-slate-600"><button onClick={() => handleSort('price')} className="flex items-center gap-1 hover:text-slate-900">Price <ArrowUpDown className="h-3 w-3" /></button></th>
                <th className="text-left p-2 font-medium text-slate-600"><button onClick={() => handleSort('stock')} className="flex items-center gap-1 hover:text-slate-900">Stock <ArrowUpDown className="h-3 w-3" /></button></th>
                <th className="text-left p-2 font-medium text-slate-600"><button onClick={() => handleSort('rating')} className="flex items-center gap-1 hover:text-slate-900">Rating <ArrowUpDown className="h-3 w-3" /></button></th>
                <th className="text-left p-2 font-medium text-slate-600">Status</th>
                <th className="text-left p-2 font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product) => (
                <tr key={product.id} className={`border-t border-slate-100 hover:bg-slate-50 ${selectedProducts.includes(product.id) ? 'bg-blue-50' : ''}`}>
                  <td className="p-2"><input type="checkbox" checked={selectedProducts.includes(product.id)} onChange={() => toggleSelectProduct(product.id)} className="rounded" /></td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center"><Image className="h-4 w-4 text-slate-400" /></div>
                      <div><div className="font-medium text-slate-900 truncate max-w-[150px]">{product.name}</div><div className="text-[10px] text-slate-400">ID: {product.id}</div></div>
                    </div>
                  </td>
                  <td className="p-2 text-slate-600 font-mono">{product.id}</td>
                  <td className="p-2"><span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px]">{product.category}</span></td>
                  <td className="p-2 font-medium text-slate-900">${product.price.toFixed(2)}</td>
                  <td className="p-2"><span className={`px-1.5 py-0.5 rounded text-[10px] ${getStockColor(product.stock)}`}>{product.stock} units</span></td>
                  <td className="p-2"><div className="flex items-center gap-1"><Star className="h-3 w-3 text-yellow-400 fill-yellow-400" /><span>{product.rating}</span></div></td>
                  <td className="p-2"><span className={`px-1.5 py-0.5 rounded-full text-[10px] capitalize ${product.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{product.status}</span></td>
                  <td className="p-2"><div className="flex items-center gap-0.5"><button className="p-1 hover:bg-slate-100 rounded"><Eye className="h-3 w-3 text-slate-500" /></button><button className="p-1 hover:bg-slate-100 rounded"><Edit className="h-3 w-3 text-slate-500" /></button><button className="p-1 hover:bg-slate-100 rounded"><Copy className="h-3 w-3 text-slate-500" /></button><button className="p-1 hover:bg-slate-100 rounded"><MoreHorizontal className="h-3 w-3 text-slate-500" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between p-3 border-t border-slate-200 bg-slate-50">
            <div className="text-xs text-slate-500">Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} products</div>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50"><ChevronLeft className="h-4 w-4" /></button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => <button key={page} onClick={() => setCurrentPage(page)} className={`px-2.5 py-1 rounded text-xs ${currentPage === page ? 'bg-blue-600 text-white' : 'border border-slate-200 hover:bg-slate-50'}`}>{page}</button>)}
              <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className="p-1.5 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-3">Top Performers</h3>
            <div className="space-y-2">
              {topPerformers.map((product, i) => (
                <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                  <div className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-600">{i + 1}</div>
                  <div className="flex-1 min-w-0"><div className="text-xs font-medium text-slate-900 truncate">{product.name}</div><div className="flex items-center gap-1 text-[10px] text-slate-500"><Star className="h-2.5 w-2.5 text-yellow-400 fill-yellow-400" />{product.rating}</div></div>
                  <div className="text-right"><div className="text-xs font-medium text-green-600">{product.revenue}</div><div className="text-[10px] text-slate-400">{product.sales} sales</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="flex items-center justify-between mb-3"><h3 className="font-medium text-slate-900 text-sm">Inventory Alerts</h3><span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[9px] rounded-full">{inventoryAlerts.length}</span></div>
            <div className="space-y-2">
              {inventoryAlerts.map((product, i) => (
                <div key={i} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded">
                  <div><div className="text-xs font-medium text-slate-900 truncate max-w-[120px]">{product.name}</div><div className="text-[10px] text-slate-500">{product.id}</div></div>
                  <div className="flex items-center gap-2"><span className={`text-[10px] font-medium ${product.stock === 0 ? 'text-red-600' : 'text-yellow-600'}`}>{product.stock} left</span><button className="px-1.5 py-0.5 bg-blue-600 text-white text-[9px] rounded">Reorder</button></div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <h3 className="font-medium text-slate-900 text-sm mb-3">Quick Insights</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-slate-600">Products viewed today</span><span className="font-medium">1,234</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Added to cart</span><span className="font-medium">456</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Conversion rate</span><span className="font-medium text-green-600">3.2%</span></div>
              <div className="flex justify-between"><span className="text-slate-600">Avg. time on page</span><span className="font-medium">2m 34s</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
