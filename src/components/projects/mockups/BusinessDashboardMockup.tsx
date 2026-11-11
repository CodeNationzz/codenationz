import { useState } from 'react';
import { LayoutDashboard, Search, ShieldCheck, Key } from 'lucide-react';

interface MockDataItem {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'Active' | 'Under Review' | 'Suspended';
  lastActive: string;
}

export const BusinessDashboardMockup = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Active' | 'Review'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const records: MockDataItem[] = [
    { id: 'ADM-01', name: 'Operations Manager', role: 'Super Admin', department: 'Executive Logistics', status: 'Active', lastActive: '2m ago' },
    { id: 'REC-08', name: 'Inventory Controller', role: 'Staff Manager', department: 'Supply Chain', status: 'Active', lastActive: '14m ago' },
    { id: 'FIN-12', name: 'Accounts Auditor', role: 'Financial Officer', department: 'Billing & Invoicing', status: 'Under Review', lastActive: '1h ago' },
    { id: 'OPS-24', name: 'Field Coordinator', role: 'Site Operator', department: 'Field Operations', status: 'Active', lastActive: '4h ago' }
  ];

  const filtered = records.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.department.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeFilter === 'Active') return matchesSearch && item.status === 'Active';
    if (activeFilter === 'Review') return matchesSearch && item.status === 'Under Review';
    return matchesSearch;
  });

  return (
    <div className="w-full rounded-xl bg-[#0e1614] border border-[#1d332b] overflow-hidden text-xs text-[#A3ADA7] shadow-2xl">
      {/* Top Header */}
      <div className="bg-[#13221d] px-4 py-2.5 border-b border-[#1d332b] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-[11px] font-mono text-[#7e968c] ml-2 flex items-center gap-1.5">
            <LayoutDashboard className="w-3 h-3 text-emerald-400" />
            <span className="text-emerald-400 font-semibold">Enterprise-Portal</span>
            <span>::</span>
            <span>admin.codenationz.system/dashboard</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#173F35] text-emerald-300 font-mono text-[10px] px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
            <Key className="w-3 h-3 text-emerald-400" />
            RBAC Enabled
          </span>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 bg-[#0b1210] border-b border-[#1d332b]">
        <div className="bg-[#121c18] p-2.5 rounded-lg border border-[#1b2f28]">
          <span className="text-[10px] text-[#788e84] block">CRUD Operations</span>
          <span className="text-sm font-bold text-[#F5F7F5] font-mono">1,420+</span>
          <span className="text-[9px] text-emerald-400 block mt-0.5">Optimized Indexing</span>
        </div>
        <div className="bg-[#121c18] p-2.5 rounded-lg border border-[#1b2f28]">
          <span className="text-[10px] text-[#788e84] block">Access Levels</span>
          <span className="text-sm font-bold text-[#F5F7F5] font-mono">3 Roles</span>
          <span className="text-[9px] text-emerald-400 block mt-0.5">Admin • Staff • Audit</span>
        </div>
        <div className="bg-[#121c18] p-2.5 rounded-lg border border-[#1b2f28]">
          <span className="text-[10px] text-[#788e84] block">Query Sanitization</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">100%</span>
          <span className="text-[9px] text-emerald-300 block mt-0.5">PDO Prepared Stmts</span>
        </div>
        <div className="bg-[#121c18] p-2.5 rounded-lg border border-[#1b2f28]">
          <span className="text-[10px] text-[#788e84] block">Data Persistence</span>
          <span className="text-sm font-bold text-[#F5F7F5] font-mono">ACID</span>
          <span className="text-[9px] text-emerald-400 block mt-0.5">InnoDB Relational DB</span>
        </div>
      </div>

      {/* CRUD Controls & Search */}
      <div className="p-3 bg-[#0e1614] border-b border-[#1d332b] flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter department / record..."
              className="w-full bg-[#121c18] border border-[#1b2f28] rounded-lg px-2.5 py-1 pl-7 text-[11px] text-[#F5F7F5] focus:outline-none focus:border-emerald-500"
            />
            <Search className="w-3 h-3 text-[#556960] absolute left-2 top-2" />
          </div>
          <div className="flex gap-1 text-[10px]">
            {(['All', 'Active', 'Review'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-2 py-1 rounded transition-colors ${
                  activeFilter === tab
                    ? 'bg-[#173F35] text-emerald-300 font-semibold'
                    : 'bg-[#121c18] text-[#788e84] hover:text-[#F5F7F5]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-emerald-400/90 w-full sm:w-auto justify-end">
          <span className="bg-[#173F35]/50 px-2 py-0.5 rounded border border-emerald-500/20">
            + Create New Record (CRUD)
          </span>
        </div>
      </div>

      {/* Records Table Preview */}
      <div className="p-3 overflow-x-auto">
        <table className="w-full text-left text-[11px]">
          <thead>
            <tr className="border-b border-[#1b2f28] text-[#6b7f75]">
              <th className="pb-2 font-mono">Record ID</th>
              <th className="pb-2">Account Title</th>
              <th className="pb-2">Access Role</th>
              <th className="pb-2">Department</th>
              <th className="pb-2">Status</th>
              <th className="pb-2 text-right">Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#15231e]">
            {filtered.map(row => (
              <tr key={row.id} className="hover:bg-[#121c18]/60 transition-colors">
                <td className="py-2 font-mono text-emerald-400 text-[10px]">{row.id}</td>
                <td className="py-2 text-[#F5F7F5] font-medium">{row.name}</td>
                <td className="py-2 text-[#8ea197]">{row.role}</td>
                <td className="py-2 text-[#788e84]">{row.department}</td>
                <td className="py-2">
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-medium ${
                    row.status === 'Active'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-amber-950 text-amber-300 border border-amber-800'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-2 text-right text-[10px] font-mono text-[#5b6e66]">{row.lastActive}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer System Specs */}
      <div className="px-4 py-2 bg-[#0b1210] border-t border-[#172722] flex items-center justify-between text-[10px] text-[#5e7168]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          Production-grade CRUD Architecture • Session Safeguards
        </span>
        <span className="font-mono text-emerald-400">PHP 8+ • MySQL 8+ • Vanilla JS</span>
      </div>
    </div>
  );
};
