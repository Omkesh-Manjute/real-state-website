import { useState, useEffect, useMemo } from 'react';
import { Building2, MessageCircle, Phone, Calendar, CheckCircle, TrendingUp, Users, Eye, BarChart3 } from 'lucide-react';
import { 
  getStoredLeads, 
  getStoredProperties, 
  getStoredSiteVisits, 
  saveLead, 
  saveSiteVisit,
  Property, 
  Lead, 
  SiteVisit 
} from '../data/mockData';

type TabType = 'overview' | 'leads' | 'properties' | 'visits' | 'analytics';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>([]);
  const [leadsFilter, setLeadsFilter] = useState('all');

  useEffect(() => {
    setLeads(getStoredLeads());
    setProperties(getStoredProperties());
    setSiteVisits(getStoredSiteVisits());
  }, []);

  const stats = useMemo(() => {
    return {
      totalLeads: leads.length,
      whatsapp: leads.filter((l) => l.type === 'whatsapp').length,
      calls: leads.filter((l) => l.type === 'call').length,
      siteVisits: siteVisits.length,
      closed: leads.filter((l) => l.status === 'closed' || l.type === 'closed').length,
      totalProperties: properties.length,
      featured: properties.filter((p) => p.featured).length,
      hotDeals: properties.filter((p) => p.hotDeal).length,
    };
  }, [leads, properties, siteVisits]);

  const tabs: { key: TabType; label: string; icon: string }[] = [
    { key: 'overview', label: 'Overview', icon: '📊' },
    { key: 'leads', label: 'Leads', icon: '📞' },
    { key: 'properties', label: 'Properties', icon: '🏠' },
    { key: 'visits', label: 'Site Visits', icon: '📅' },
    { key: 'analytics', label: 'Analytics', icon: '📈' },
  ];

  const getLeadTypeBadge = (type: string) => {
    switch (type) {
      case 'whatsapp': return 'bg-green-100 text-green-700';
      case 'call': return 'bg-blue-100 text-blue-700';
      case 'site-visit': return 'bg-amber-100 text-amber-700';
      case 'closed': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'new': return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'contacted': return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'visited': return 'bg-purple-50 text-purple-700 border border-purple-200';
      case 'closed': return 'bg-green-50 text-green-700 border border-green-200';
      case 'lost': return 'bg-red-50 text-red-700 border border-red-200';
      default: return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  const handleStatusChange = (leadId: string, newStatus: Lead['status']) => {
    if (!newStatus) return;
    const updated = leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
    setLeads(updated);
    const leadToUpdate = updated.find(l => l.id === leadId);
    if (leadToUpdate) {
      saveLead(leadToUpdate);
    }
  };

  const handleVisitStatusChange = (visitId: string, newStatus: SiteVisit['status']) => {
    const updated = siteVisits.map(v => v.id === visitId ? { ...v, status: newStatus } : v);
    setSiteVisits(updated);
    const visitToUpdate = updated.find(v => v.id === visitId);
    if (visitToUpdate) {
      saveSiteVisit(visitToUpdate);
    }
  };

  const filteredLeadsList = useMemo(() => {
    if (leadsFilter === 'all') return leads;
    return leads.filter(l => l.type === leadsFilter);
  }, [leads, leadsFilter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="hero-gradient py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Poppins' }}>📊 Admin Dashboard</h1>
          <p className="text-blue-200 text-sm">Manage properties, real-time inquiries, site visits, and leads</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { label: 'Total Leads', value: stats.totalLeads, icon: MessageCircle, color: 'bg-blue-50 text-blue-600', iconColor: 'text-blue-500' },
                { label: 'WhatsApp', value: stats.whatsapp, icon: Phone, color: 'bg-green-50 text-green-600', iconColor: 'text-green-500' },
                { label: 'Calls', value: stats.calls, icon: Phone, color: 'bg-purple-50 text-purple-600', iconColor: 'text-purple-500' },
                { label: 'Site Visits', value: stats.siteVisits, icon: Calendar, color: 'bg-amber-50 text-amber-600', iconColor: 'text-amber-500' },
                { label: 'Closed Deals', value: stats.closed, icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600', iconColor: 'text-emerald-500' },
              ].map((stat) => (
                <div key={stat.label} className={`${stat.color} rounded-2xl p-5 shadow-sm`}>
                  <stat.icon size={24} className={stat.iconColor} />
                  <div className="text-3xl font-bold mt-2">{stat.value}</div>
                  <div className="text-xs opacity-70">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Property Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                    <Building2 size={20} className="text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Properties</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalProperties}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Residential</span><span className="font-medium">{properties.filter(p => p.category === 'residential').length}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Land</span><span className="font-medium">{properties.filter(p => p.category === 'land').length}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Commercial</span><span className="font-medium">{properties.filter(p => p.category === 'commercial').length}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Rental</span><span className="font-medium">{properties.filter(p => p.category === 'rental').length}</span></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <TrendingUp size={20} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Featured & Hot</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.featured + stats.hotDeals}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-500">⭐ Featured</span><span className="font-medium">{stats.featured}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">🔥 Hot Deals</span><span className="font-medium">{stats.hotDeals}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">🚀 Newly Added</span><span className="font-medium">{properties.filter(p => p.newlyAdded).length}</span></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Users size={20} className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Conversion Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalLeads > 0 ? ((stats.closed / stats.totalLeads) * 100).toFixed(0) : 0}%</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Lead → Visit</span><span className="font-medium text-amber-500">{stats.totalLeads > 0 ? ((stats.siteVisits / stats.totalLeads) * 100).toFixed(0) : 0}%</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">Visit → Close</span><span className="font-medium text-green-500">{stats.siteVisits > 0 ? ((stats.closed / stats.siteVisits) * 100).toFixed(0) : 0}%</span></div>
                </div>
              </div>
            </div>

            {/* Recent Leads */}
            <div className="bg-white rounded-2xl shadow-md">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Recent Leads</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {leads.slice(0, 5).map((lead) => (
                  <div key={lead.id} className="p-4 flex items-center gap-3 hover:bg-gray-50">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 font-bold text-sm">
                      {lead.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                      <p className="text-xs text-gray-500 truncate">{lead.message}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getLeadTypeBadge(lead.type)}`}>
                      {lead.type === 'whatsapp' ? '💬' : lead.type === 'call' ? '📞' : lead.type === 'site-visit' ? '📅' : '✅'} {lead.type}
                    </span>
                    <span className="text-xs text-gray-400">{lead.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-4">
              <h3 className="font-bold text-gray-900">All Leads ({filteredLeadsList.length})</h3>
              <div className="flex gap-1.5 overflow-x-auto">
                {['all', 'whatsapp', 'call', 'site-visit', 'closed'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setLeadsFilter(type)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                      leadsFilter === type
                        ? 'bg-primary-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {type === 'all' ? 'All' : type}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-left border-b">
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Name</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Phone</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Property</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Channel</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Status</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Date</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLeadsList.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50/50">
                      <td className="p-3.5 text-sm font-semibold text-gray-950">{lead.name}</td>
                      <td className="p-3.5 text-sm text-gray-600">
                        <div>
                          <div>{lead.phone}</div>
                          <div className="flex gap-2.5 mt-1">
                            <a href={`tel:${lead.phone}`} className="text-blue-500 hover:underline text-xs font-medium">Call</a>
                            <a href={`https://wa.me/${lead.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline text-xs font-medium">WhatsApp</a>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 text-sm">
                        <div className="flex flex-col">
                          <span className="px-2 py-0.5 rounded bg-primary-50 border border-primary-100 text-primary-600 text-xs font-bold w-fit">{lead.propertyId}</span>
                          <span className="text-[10px] text-gray-400 mt-1 max-w-[150px] truncate">{lead.propertyName}</span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getLeadTypeBadge(lead.type)}`}>
                          {lead.type}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <select
                          value={lead.status || 'new'}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value as any)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold outline-none cursor-pointer ${getStatusColor(lead.status || 'new')}`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="visited">Visited</option>
                          <option value="closed">Closed</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>
                      <td className="p-3.5 text-xs text-gray-500">{lead.date}</td>
                      <td className="p-3.5 text-xs text-gray-500 max-w-xs truncate">{lead.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Properties Tab */}
        {activeTab === 'properties' && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Manage Properties ({properties.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 text-left border-b">
                    <th className="p-3.5 text-xs font-semibold text-gray-500">ID</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Title</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Category</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Area</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Price</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Status</th>
                    <th className="p-3.5 text-xs font-semibold text-gray-500">Badges</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {properties.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/50">
                      <td className="p-3.5 text-sm font-bold text-primary-500">{p.id}</td>
                      <td className="p-3.5 text-sm font-medium text-gray-900 max-w-xs truncate">{p.title}</td>
                      <td className="p-3.5 text-sm text-gray-600 capitalize">{p.category}</td>
                      <td className="p-3.5 text-sm text-gray-600">{p.area}</td>
                      <td className="p-3.5 text-sm font-semibold text-gray-900">{p.priceLabel}</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                          Available
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="flex gap-1.5">
                          {p.featured && <span className="text-xs" title="Featured">⭐</span>}
                          {p.hotDeal && <span className="text-xs" title="Hot Deal">🔥</span>}
                          {p.newlyAdded && <span className="text-xs" title="New listing">🚀</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Site Visits Tab */}
        {activeTab === 'visits' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Site Visit Schedule ({siteVisits.length})</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteVisits.map((visit) => (
                <div key={visit.id} className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg font-bold">
                        📅
                      </div>
                      <select
                        value={visit.status}
                        onChange={(e) => handleVisitStatusChange(visit.id, e.target.value as any)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold outline-none cursor-pointer ${
                          visit.status === 'confirmed' ? 'bg-green-50 text-green-700 border-green-200' :
                          visit.status === 'completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          visit.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                          'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <h4 className="font-bold text-gray-950 mb-1 line-clamp-1">{visit.propertyName}</h4>
                    <p className="text-xs text-primary-500 font-mono mb-4">{visit.propertyId}</p>
                    <div className="space-y-2 text-sm text-gray-600 border-t border-gray-100 pt-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Customer:</span>
                        <span className="font-medium text-gray-900">{visit.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Phone:</span>
                        <span className="font-medium text-gray-900">{visit.customerPhone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Date:</span>
                        <span className="font-medium text-gray-900">{visit.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Time:</span>
                        <span className="font-medium text-gray-900">{visit.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-2 pt-3 border-t border-gray-100">
                    <a href={`tel:${visit.customerPhone}`} className="flex-1 text-center py-2.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-100 transition-colors">
                      📞 Call
                    </a>
                    <a href={`https://wa.me/${visit.customerPhone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 bg-green-50 text-green-600 rounded-xl text-xs font-bold hover:bg-green-100 transition-colors">
                      💬 WhatsApp
                    </a>
                  </div>
                </div>
              ))}
              {siteVisits.length === 0 && (
                <div className="col-span-full bg-white rounded-2xl shadow-md p-10 text-center text-gray-400">
                  No site visits scheduled.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Lead Sources Chart */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <BarChart3 size={18} className="text-primary-500" /> Lead Sources
                </h3>
                <div className="space-y-3">
                  {[
                    { source: 'WhatsApp', count: stats.whatsapp, total: stats.totalLeads, color: 'bg-green-500' },
                    { source: 'Phone Calls', count: stats.calls, total: stats.totalLeads, color: 'bg-blue-500' },
                    { source: 'Site Visits', count: stats.siteVisits, total: stats.totalLeads, color: 'bg-amber-500' },
                    { source: 'Closed Deals', count: stats.closed, total: stats.totalLeads, color: 'bg-purple-500' },
                  ].map((item) => (
                    <div key={item.source}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.source}</span>
                        <span className="font-medium">{item.count} ({item.total > 0 ? ((item.count / item.total) * 100).toFixed(0) : 0}%)</span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.total > 0 ? (item.count / item.total) * 100 : 0}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Area Distribution */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Eye size={18} className="text-primary-500" /> Properties by Area
                </h3>
                <div className="space-y-2">
                  {['Gondia City', 'Ganesh Nagar', 'Rail Toli', 'Ram Nagar', 'Fulchur', 'Karanja'].map((area) => {
                    const count = properties.filter(p => p.area === area).length;
                    return (
                      <div key={area} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">📍 {area}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${stats.totalProperties > 0 ? (count / stats.totalProperties) * 100 : 0}%` }} />
                          </div>
                          <span className="font-medium w-6 text-right">{count}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Monthly Performance */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4">📈 Monthly Performance</h3>
                <div className="grid grid-cols-4 gap-2">
                  {['Oct', 'Nov', 'Dec', 'Jan'].map((month, i) => (
                    <div key={month} className="text-center">
                      <div className="h-24 flex items-end justify-center mb-1">
                        <div
                          className="w-8 rounded-t-md gold-gradient"
                          style={{ height: `${30 + i * 15 + Math.random() * 20}px` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-gray-900 mb-4">⚡ Quick Actions</h3>
                <div className="space-y-2">
                  <button onClick={() => alert('Leads exported (Simulated)')} className="w-full text-left p-3 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium hover:bg-blue-100 transition-colors">
                    📤 Export Leads to Excel
                  </button>
                  <button onClick={() => alert('Broadcast sent (Simulated)')} className="w-full text-left p-3 rounded-lg bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 transition-colors">
                    💬 Send WhatsApp Broadcast
                  </button>
                  <button onClick={() => alert('Select a property from the Properties tab to feature')} className="w-full text-left p-3 rounded-lg bg-amber-50 text-amber-700 text-sm font-medium hover:bg-amber-100 transition-colors">
                    ⭐ Mark Property as Featured
                  </button>
                  <button onClick={() => alert('Report generated (Simulated)')} className="w-full text-left p-3 rounded-lg bg-purple-50 text-purple-700 text-sm font-medium hover:bg-purple-100 transition-colors">
                    📊 Generate Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
