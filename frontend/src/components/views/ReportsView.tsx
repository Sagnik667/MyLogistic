import React from 'react';
import { FileText, Download, CheckCircle2, FileSpreadsheet } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const reports = [
    { id: 1, title: 'Daily Delivery SLA Compliance Report', category: 'SLA Audit', date: 'May 26, 2026', size: '2.4 MB' },
    { id: 2, title: 'Disruption & Incident Propagation Log', category: 'Risk Audit', date: 'May 25, 2026', size: '1.8 MB' },
    { id: 3, title: 'Multi-Warehouse Inventory Safety Stock Exceptions', category: 'Inventory Audit', date: 'May 24, 2026', size: '3.1 MB' },
    { id: 4, title: 'Carrier Performance & Lane Transit Times', category: 'Transporter Audit', date: 'May 23, 2026', size: '4.2 MB' },
  ];

  const handleDownloadCsv = (title: string) => {
    const csvContent = "data:text/csv;charset=utf-8,Report,GeneratedDate,Status\n" + `${title},2026-05-26,Verified`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${title.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-blue-600" /> Operational & Audit Reports
        </h3>
        <p className="text-xs text-slate-500 font-medium">Export operational compliance, disruption logs, and carrier audit reports</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="divide-y divide-slate-100">
          {reports.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{r.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                    <span>Category: <strong className="text-slate-700">{r.category}</strong></span>
                    <span>Date: {r.date}</span>
                    <span>Size: {r.size}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDownloadCsv(r.title)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-2xs"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
