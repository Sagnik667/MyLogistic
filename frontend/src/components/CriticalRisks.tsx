import React from 'react';
import { AlertTriangle, ArrowRight, ShieldAlert, Package, Users } from 'lucide-react';

interface CriticalRisksProps {
  heroShipmentDelay: number;
  onSelectHeroShipment: () => void;
  onOpenWhatIfModal: () => void;
}

export const CriticalRisks: React.FC<CriticalRisksProps> = ({
  heroShipmentDelay,
  onSelectHeroShipment,
  onOpenWhatIfModal,
}) => {
  const isHeroDelayed = heroShipmentDelay > 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col h-[520px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-900 text-base">Critical Risks</h3>
          <span className="w-5 h-5 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center">
            3
          </span>
        </div>
      </div>

      {/* Risks List */}
      <div className="space-y-3 flex-1 overflow-y-auto pr-1">
        {/* SHP-1042 Hero Card */}
        <div className={`p-3.5 rounded-xl border transition-all ${
          isHeroDelayed ? 'bg-red-50/60 border-red-200' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-bold text-slate-900 text-sm">SHP-1042</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isHeroDelayed ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {isHeroDelayed ? 'High Risk' : 'On Schedule'}
            </span>
          </div>

          <p className={`text-xs font-bold mb-1 ${isHeroDelayed ? 'text-red-700' : 'text-emerald-700'}`}>
            {isHeroDelayed ? `+${heroShipmentDelay} min delay predicted` : 'Operating On Time'}
          </p>

          <p className="text-xs text-slate-500 font-medium mb-3">Mumbai → Delhi</p>

          {/* Badges */}
          <div className="grid grid-cols-3 gap-1.5 text-[11px] mb-3">
            <div className="bg-white p-1.5 rounded-md border border-slate-200 flex flex-col">
              <span className="text-[9px] text-slate-400 font-semibold uppercase">Inventory Impact</span>
              <span className={`font-bold ${isHeroDelayed ? 'text-red-600' : 'text-emerald-600'}`}>
                {isHeroDelayed ? 'High' : 'Normal'}
              </span>
            </div>

            <div className="bg-white p-1.5 rounded-md border border-slate-200 flex flex-col">
              <span className="text-[9px] text-slate-400 font-semibold uppercase">Orders Affected</span>
              <span className="font-bold text-slate-900">
                {isHeroDelayed ? 7 : 0}
              </span>
            </div>

            <div className="bg-white p-1.5 rounded-md border border-slate-200 flex flex-col">
              <span className="text-[9px] text-slate-400 font-semibold uppercase">SLA Risk</span>
              <span className={`font-bold ${isHeroDelayed ? 'text-red-600' : 'text-emerald-600'}`}>
                {isHeroDelayed ? 'High' : 'Low'}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onSelectHeroShipment}
            className="w-full bg-white border border-red-300 text-red-700 font-semibold text-xs py-1.5 rounded-lg hover:bg-red-50 transition-colors shadow-2xs"
          >
            View Impact
          </button>
        </div>

        {/* Secondary Risk Cards */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-slate-900 text-sm">SHP-1077</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
              Medium Risk
            </span>
          </div>
          <p className="text-xs font-semibold text-amber-700 mb-1">+32 min delay predicted</p>
          <p className="text-xs text-slate-500 font-medium">Kolkata → Bengaluru</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-slate-900 text-sm">SHP-1093</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
              Medium Risk
            </span>
          </div>
          <p className="text-xs font-semibold text-amber-700 mb-1">+28 min delay predicted</p>
          <p className="text-xs text-slate-500 font-medium">Hyderabad → Ahmedabad</p>
        </div>
      </div>

      {/* Footer Link */}
      <div className="pt-3 border-t border-slate-100 text-center">
        <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
          View All Risks <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
