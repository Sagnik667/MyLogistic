import React from 'react';
import { HelpCircle, X, CheckCircle2, ShieldCheck, PlaySquare, Network, Database } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 relative max-h-[85vh] overflow-y-auto animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg">MyLogistics Operator Guide & System Manual</h3>
            <p className="text-xs text-slate-500">Platform mechanics, hero demonstration workflow, and RBAC persona guide</p>
          </div>
        </div>

        <div className="space-y-4 text-xs text-slate-600">
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
              <Network className="w-4 h-4 text-blue-600" /> Core Differentiator: Impact Intelligence
            </h4>
            <p className="text-slate-600 leading-relaxed">
              Unlike generic GPS tracking tools, MyLogistics calculates the downstream operational consequences of shipment disruptions across the entire supply chain:
            </p>
            <div className="mt-2 bg-white p-2.5 rounded-lg border border-slate-200 font-mono font-bold text-[11px] text-blue-700 text-center">
              Shipment Delay → ETA Factor Breakdown → Inventory Buffer Breach → Production Line Risk → Customer Orders Impact → SLA Exposure
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
              <PlaySquare className="w-4 h-4 text-emerald-600" /> Hero Demo Sequence (SHP-1042)
            </h4>
            <ol className="list-decimal list-inside space-y-1.5">
              <li><strong>Initial State</strong>: Log in as <code>Sagnik Bhowmick (Admin)</code>. Observe SHP-1042 (Mumbai → Delhi) operating <strong>On Time</strong>.</li>
              <li><strong>Trigger Disruption</strong>: Click <strong>"Trigger Delay (+65m Hero)"</strong> in the live telemetry bar.</li>
              <li><strong>Observe Real-Time Propagation</strong>: Watch Socket.IO update predicted ETA (+65m delay breakdown), inventory buffer drop below safety threshold (1,200 → 400 units), Production Line 3 flagged High Risk, 7 orders affected, and 3 SLA breaches.</li>
              <li><strong>What-If Simulator</strong>: Click <strong>"Simulate Impact"</strong>, select <strong>"+2 Hours"</strong>, and compare Current vs Projected metrics.</li>
              <li><strong>Recovery</strong>: Click <strong>"Resume"</strong> or <strong>"Deliver"</strong> to restore safe operational state.</li>
            </ol>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-600" /> RBAC Credentials & Permissions
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-white p-2 rounded border border-slate-200">
                <strong>ADMIN</strong>: <code>admin@mylogistics.com</code> / <code>Admin@123</code> (Full Access)
              </div>
              <div className="bg-white p-2 rounded border border-slate-200">
                <strong>MANUFACTURER</strong>: <code>mfg@mylogistics.com</code> / <code>Mfg@123</code> (Operations)
              </div>
              <div className="bg-white p-2 rounded border border-slate-200">
                <strong>WAREHOUSE</strong>: <code>warehouse@mylogistics.com</code> / <code>Wh@123</code> (Assigned WH)
              </div>
              <div className="bg-white p-2 rounded border border-slate-200">
                <strong>TRANSPORTER</strong>: <code>transporter@mylogistics.com</code> / <code>Transporter@123</code> (Assigned Route)
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700 transition-colors"
          >
            Got it, Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
