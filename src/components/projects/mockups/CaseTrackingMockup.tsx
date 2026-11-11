import { useState } from 'react';
import { Search, CheckCircle2, Clock, AlertCircle, Database, UserCheck, Calendar } from 'lucide-react';

interface CaseRecord {
  trackingId: string;
  title: string;
  category: string;
  station: string;
  officer: string;
  dateFiled: string;
  status: 'In Progress' | 'Under Review' | 'Resolved';
  timeline: { title: string; date: string; completed: boolean }[];
  summary: string;
}

export const CaseTrackingMockup = () => {
  const cases: Record<string, CaseRecord> = {
    'TB-2024-0891': {
      trackingId: 'TB-2024-0891',
      title: 'Commercial Property Boundary & Title Dispute Verification',
      category: 'Property & Civil Dispute',
      station: 'Tiger Base Command, Owerri, Imo State',
      officer: 'Inspector C. Okonkwo (Badge #TB-402)',
      dateFiled: '14 Oct 2024',
      status: 'In Progress',
      timeline: [
        { title: 'Case Lodged & File Digitized', date: '14 Oct 2024', completed: true },
        { title: 'Initial Statements Recorded to Database', date: '18 Oct 2024', completed: true },
        { title: 'Physical Site Inspection Logged', date: '29 Oct 2024', completed: true },
        { title: 'Arbitration Hearing & Legal Evaluation', date: 'Pending Hearing', completed: false }
      ],
      summary: 'Case file logged via computerized registry. Survey plans cross-referenced and witness statements securely stored with database timestamps.'
    },
    'TB-2024-1042': {
      trackingId: 'TB-2024-1042',
      title: 'Inter-Community Mercantile Inventory Audit Verification',
      category: 'Commercial Arbitration',
      station: 'Tiger Base Command, Owerri, Imo State',
      officer: 'Sgt. M. Nwosu (Badge #TB-118)',
      dateFiled: '02 Nov 2024',
      status: 'Under Review',
      timeline: [
        { title: 'Digital Docket Created', date: '02 Nov 2024', completed: true },
        { title: 'Financial Invoices & Receipts Cataloged', date: '05 Nov 2024', completed: true },
        { title: 'Auditor Reconciliation Report Uploaded', date: 'Pending Review', completed: false }
      ],
      summary: 'Computerized tracking system designated to track merchant claims across regional market clusters in Owerri.'
    }
  };

  const [inputVal, setInputVal] = useState('TB-2024-0891');
  const [activeRecord, setActiveRecord] = useState<CaseRecord | null>(cases['TB-2024-0891']);
  const [searchedId, setSearchedId] = useState('TB-2024-0891');
  const [queryTime, setQueryTime] = useState('3.8ms');

  const handleLookup = (id: string) => {
    setSearchedId(id);
    if (cases[id]) {
      setActiveRecord(cases[id]);
      setQueryTime((Math.random() * 2 + 2.5).toFixed(1) + 'ms');
    } else {
      setActiveRecord(null);
    }
  };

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
            <Database className="w-3 h-3 text-emerald-400" />
            <span className="text-emerald-400 font-semibold">TigerBase-CIS</span>
            <span>::</span>
            <span>case-tracking.php?id={searchedId}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#173F35] text-emerald-300 font-mono text-[10px] px-2 py-0.5 rounded border border-emerald-500/20">
            Tiger Base, Owerri, Imo State
          </span>
        </div>
      </div>

      {/* Lookup Bar */}
      <div className="p-3 bg-[#0b1210] border-b border-[#1d332b] flex flex-col sm:flex-row gap-2 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto flex-1">
          <div className="relative flex-1 max-w-sm">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="e.g. TB-2024-0891"
              className="w-full bg-[#121c18] border border-[#1b2f28] rounded-lg px-3 py-1.5 pl-8 text-[11px] text-[#F5F7F5] focus:outline-none focus:border-emerald-500 font-mono"
            />
            <Search className="w-3.5 h-3.5 text-[#5f746b] absolute left-2.5 top-2.5" />
          </div>
          <button
            onClick={() => handleLookup(inputVal.trim())}
            className="bg-[#173F35] hover:bg-[#1E5044] text-emerald-300 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer"
          >
            Track Case
          </button>
        </div>

        {/* Quick ID selectors */}
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="text-[#647970]">Try records:</span>
          {Object.keys(cases).map((key) => (
            <button
              key={key}
              onClick={() => {
                setInputVal(key);
                handleLookup(key);
              }}
              className={`px-2 py-0.5 rounded font-mono transition-colors cursor-pointer ${
                searchedId === key
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-[#121c18] text-[#8fa097] hover:text-[#F5F7F5]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Record Content Area */}
      <div className="p-4">
        {activeRecord ? (
          <div className="space-y-3">
            {/* Case Overview Card */}
            <div className="bg-[#121c18] p-3 rounded-lg border border-[#1b2f28]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1b2f28] pb-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-emerald-400 font-bold text-xs">{activeRecord.trackingId}</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {activeRecord.status}
                    </span>
                  </div>
                  <h4 className="text-[#F5F7F5] font-semibold text-[12px] mt-0.5">{activeRecord.title}</h4>
                </div>
                <div className="text-right text-[10px] text-[#788e84]">
                  <div>Category: <span className="text-[#F5F7F5]">{activeRecord.category}</span></div>
                  <div>Station: <span className="text-emerald-400">{activeRecord.station}</span></div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] text-[#869c91]">
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3 h-3 text-emerald-400" />
                  <span>Assigned: <strong className="text-[#F5F7F5]">{activeRecord.officer}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-emerald-400" />
                  <span>Filed Date: <strong className="text-[#F5F7F5]">{activeRecord.dateFiled}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Database className="w-3 h-3 text-emerald-400" />
                  <span>DB Response: <strong className="text-emerald-300 font-mono">{queryTime}</strong></span>
                </div>
              </div>
            </div>

            {/* Workflow Timeline */}
            <div className="bg-[#121c18] p-3 rounded-lg border border-[#1b2f28]">
              <div className="text-[11px] font-semibold text-[#F5F7F5] mb-2 flex items-center justify-between">
                <span>Case File Progress Workflow</span>
                <span className="text-[10px] text-emerald-400 font-mono">Status: Digitized Audit Trail</span>
              </div>
              <div className="space-y-2">
                {activeRecord.timeline.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      {step.completed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-amber-400/80" />
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <span className={`text-[11px] ${step.completed ? 'text-[#F5F7F5]' : 'text-[#7e968c]'}`}>
                        {step.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#556960]">{step.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SQL Query Inspector Preview */}
            <div className="p-2.5 rounded bg-[#0b1210] border border-[#172722] font-mono text-[10px] text-[#788e84]">
              <div className="text-emerald-400/90 font-semibold mb-1">
                // PHP Server-Side Database Query
              </div>
              <code>
                $stmt = $pdo-&gt;prepare(&quot;SELECT * FROM case_dockets WHERE tracking_code = ? AND status != 'Archived'&quot;);
                <br />
                $stmt-&gt;execute([$cleanTrackingCode]);
              </code>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center bg-[#121c18] rounded-lg border border-[#1b2f28]">
            <AlertCircle className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-[#F5F7F5] font-semibold text-[12px]">No Case File Found</div>
            <div className="text-[#788e84] text-[11px] mt-1">
              No computerized record matches &quot;{searchedId}&quot;. Try selecting one of the test records above.
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-4 py-2 border-t border-[#172722] bg-[#0c1412] flex items-center justify-between text-[10px] text-[#63776e]">
        <span>Academic final-year project — Tiger Base, Owerri, Imo State</span>
        <span className="font-mono text-emerald-400">PHP • MySQL Relational Indexing</span>
      </div>
    </div>
  );
};
