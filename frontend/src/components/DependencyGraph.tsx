import React, { useState } from 'react';
import { 
  Truck, 
  Warehouse, 
  Factory, 
  Users, 
  ShieldAlert, 
  DollarSign, 
  Cpu, 
  Compass, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Activity,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface DependencyGraphProps {
  heroDelay: number;
  token?: string | null;
  onOpenWhatIfModal?: () => void;
  isSimulated?: boolean;
}

export const DependencyGraph: React.FC<DependencyGraphProps> = ({
  heroDelay,
  onOpenWhatIfModal,
  isSimulated = false,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Dynamic operational state derived from backend logic
  const isDelayed = heroDelay >= 30;
  const isHighRisk = heroDelay >= 60;
  const isCritical = heroDelay >= 180;

  const inventoryUnits = isCritical ? 400 : (isHighRisk ? 600 : (isDelayed ? 900 : 1200));
  const inventoryStatusText = isCritical ? 'Breached (<500)' : (isHighRisk ? 'Below Safety Stock' : 'Sufficient Buffer');
  
  const lineStatusText = isCritical ? 'Line Halt Imminent' : (isHighRisk ? 'High Risk' : (isDelayed ? 'Watch' : 'Healthy'));
  const lineRiskLevel = (isHighRisk || isCritical) ? 'HIGH' : (isDelayed ? 'MEDIUM' : 'LOW');

  const ordersCount = isCritical ? 12 : (isHighRisk ? 7 : (isDelayed ? 4 : 0));
  const slaBreaches = isCritical ? 5 : (isHighRisk ? 3 : (isDelayed ? 1 : 0));
  
  // Live backend calculated financial exposure ($12,500 per breach)
  const financialPenaltyNum = slaBreaches * 12500;
  const financialExposureFormatted = financialPenaltyNum > 0 
    ? `$${financialPenaltyNum.toLocaleString()}`
    : '$0 Exposure';

  // Node definitions for SVG layout
  const nodes = [
    {
      id: 'shipment',
      label: 'Shipment',
      code: 'SHP-1042',
      subtext: isDelayed ? `+${heroDelay} min delay` : 'On Schedule (Mumbai → Delhi)',
      category: 'TELEMETRY',
      x: 400,
      y: 60,
      status: isHighRisk ? 'CRITICAL' : (isDelayed ? 'WARNING' : 'HEALTHY'),
      icon: Truck,
      details: {
        'Tracking ID': 'SHP-1042',
        'Route': 'Mumbai → Delhi (NH-44)',
        'Carrier': 'Blue Dart Logistics',
        'Speed': isDelayed ? '35 km/h' : '65 km/h',
        'Status': isDelayed ? `Delayed +${heroDelay} min` : 'On Time',
      }
    },
    {
      id: 'warehouse',
      label: 'Warehouse Hub',
      code: 'Delhi Northern Hub',
      subtext: 'Inbound Dock Bay 4',
      category: 'ENTITY',
      x: 180,
      y: 180,
      status: isDelayed ? 'WARNING' : 'HEALTHY',
      icon: Warehouse,
      details: {
        'Facility': 'Delhi Northern Fulfillment Centre',
        'Dock Status': 'Awaiting SHP-1042',
        'Capacity': '88% Occupied',
        'Manager': 'Amit Verma',
      }
    },
    {
      id: 'inventory',
      label: 'Component Stock',
      code: 'Component A',
      subtext: `${inventoryUnits} units (${inventoryStatusText})`,
      category: 'RESOURCE',
      x: 400,
      y: 180,
      status: (isHighRisk || isCritical) ? 'CRITICAL' : 'HEALTHY',
      icon: Layers,
      details: {
        'Item': 'Component A (Microcontroller)',
        'Current Stock': `${inventoryUnits} units`,
        'Safety Threshold': '500 units',
        'Buffer State': inventoryStatusText,
      }
    },
    {
      id: 'production',
      label: 'Assembly Plant',
      code: 'Production Line 3',
      subtext: lineStatusText,
      category: 'MANUFACTURING',
      x: 620,
      y: 180,
      status: (isHighRisk || isCritical) ? 'CRITICAL' : (isDelayed ? 'WARNING' : 'HEALTHY'),
      icon: Factory,
      details: {
        'Line': 'Production Line 3 (Delhi EV Plant)',
        'Daily Target': '300 units/day',
        'Operating Risk': lineRiskLevel,
        'Est. Halt Window': (isHighRisk || isCritical) ? '1.2 Hours' : 'Safe (18 hrs)',
      }
    },
    {
      id: 'engine',
      label: 'IMPACT ENGINE',
      code: 'Core Traversal Layer',
      subtext: 'Dependency Graph Propagation & Evaluation',
      category: 'PROCESSING',
      x: 400,
      y: 300,
      status: 'PROCESSING',
      icon: Cpu,
      details: {
        'Engine': 'Deterministic Graph Traversal Engine',
        'Causal Chain': 'Shipment → Inventory → Production → Orders → SLA',
        'Active Mode': isSimulated ? 'Hypothetical Simulation' : 'Live Real-Time',
        'Evaluation State': isDelayed ? 'Active Disruption Flowing' : 'Normal Baseline',
      }
    },
    {
      id: 'orders',
      label: 'Customer Orders',
      code: `${ordersCount} Orders Affected`,
      subtext: ordersCount > 0 ? 'Tata Motors & Enterprise Clients' : 'All Orders On Track',
      category: 'DEMAND',
      x: 400,
      y: 410,
      status: ordersCount > 0 ? (ordersCount >= 7 ? 'CRITICAL' : 'WARNING') : 'HEALTHY',
      icon: Users,
      details: {
        'Impacted Orders': `${ordersCount} Customer Purchase Orders`,
        'Primary Account': 'Tata Motors Component Div',
        'Delivery Window': 'May 25, 12:00 PM',
      }
    },
    {
      id: 'sla',
      label: 'SLA Risk',
      code: `${slaBreaches} Imminent Breaches`,
      subtext: slaBreaches > 0 ? 'Contract Penalty Threshold Crossed' : 'Zero Contract Breaches',
      category: 'GOVERNANCE',
      x: 400,
      y: 510,
      status: slaBreaches > 0 ? 'CRITICAL' : 'HEALTHY',
      icon: ShieldAlert,
      details: {
        'Contract Breaches': `${slaBreaches} Breaches Predicted`,
        'SLA Terms': '24-hour Delivery Commitment',
        'Client Impact': 'High Penalty Exposure',
      }
    },
    {
      id: 'financial',
      label: 'FINANCIAL EXPOSURE',
      code: financialExposureFormatted,
      subtext: 'Live Calculated Cash Risk Penalty',
      category: 'EXPOSURE',
      x: 400,
      y: 610,
      status: slaBreaches > 0 ? 'CRITICAL' : 'HEALTHY',
      icon: DollarSign,
      details: {
        'Calculated Penalty': financialExposureFormatted,
        'Penalty Formula': `$12,500 × ${slaBreaches} Breached SLAs`,
        'Financial Risk Status': slaBreaches > 0 ? 'HIGH CASH PENALTY' : 'ZERO FINANCIAL LOSS',
      }
    },
    {
      id: 'decision',
      label: 'DECISION CENTRE',
      code: 'Action & Mitigation Studio',
      subtext: 'Insights, simulation and recommended actions',
      category: 'ACTION',
      x: 400,
      y: 710,
      status: 'ACTION',
      icon: Compass,
      details: {
        'Recommendation': isDelayed 
          ? 'Execute Emergency Expedite: Dispatch 200 units from Bengaluru Hub' 
          : 'Maintain Standard Operating Monitoring',
        'Action Status': 'Ready for Operator Execution',
      }
    }
  ];

  // SVG Connection Edges (Curved network connections)
  const edges = [
    { from: 'shipment', to: 'warehouse', active: isDelayed },
    { from: 'shipment', to: 'inventory', active: isDelayed },
    { from: 'shipment', to: 'production', active: isDelayed },
    { from: 'warehouse', to: 'engine', active: isDelayed },
    { from: 'inventory', to: 'engine', active: isDelayed },
    { from: 'production', to: 'engine', active: isDelayed },
    { from: 'engine', to: 'orders', active: isDelayed },
    { from: 'orders', to: 'sla', active: isDelayed },
    { from: 'sla', to: 'financial', active: isDelayed },
    { from: 'financial', to: 'decision', active: isDelayed },
  ];

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.15, 1.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.15, 0.7));
  const handleResetZoom = () => setZoomLevel(1);

  const selectedNodeObj = nodes.find(n => n.id === selectedNode);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-900 text-base">Dependency Graph</h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              isSimulated 
                ? 'bg-purple-50 text-purple-700 border-purple-200' 
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              {isSimulated ? 'Speculative What-If Model' : 'Live Telemetry State'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Live operational relationships and disruption propagation path</p>
        </div>

        {/* Graph Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-slate-600">
            <button
              onClick={handleZoomIn}
              className="p-1 hover:bg-white rounded transition-colors text-slate-700"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1.5 min-w-[36px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={handleZoomOut}
              className="p-1 hover:bg-white rounded transition-colors text-slate-700"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1 hover:bg-white rounded transition-colors text-slate-700 border-l border-slate-200 ml-0.5"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {onOpenWhatIfModal && (
            <button
              onClick={onOpenWhatIfModal}
              className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg transition-colors shadow-2xs flex items-center gap-1.5"
            >
              <Activity className="w-3.5 h-3.5" />
              Simulate Impact
            </button>
          )}
        </div>
      </div>

      {/* SVG Canvas Area with Subtle Dot Matrix Background */}
      <div 
        className="w-full bg-slate-50/60 rounded-xl border border-slate-200/80 overflow-hidden relative min-h-[640px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div 
          className="transition-transform duration-200 ease-out w-full h-full flex items-center justify-center p-4"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <svg 
            viewBox="0 0 800 780" 
            className="w-full max-w-[800px] h-auto overflow-visible"
          >
            <defs>
              {/* Arrowhead Marker */}
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
              </marker>

              <marker
                id="arrow-active"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
              </marker>

              {/* Processing Layer Gradient */}
              <linearGradient id="engineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>

            {/* Render Connecting Edges */}
            {edges.map((edge, idx) => {
              const source = nodes.find(n => n.id === edge.from)!;
              const target = nodes.find(n => n.id === edge.to)!;

              // Curved Bezier calculation
              const dx = target.x - source.x;
              const dy = target.y - source.y;
              const cy1 = source.y + dy * 0.5;
              const cy2 = target.y - dy * 0.5;
              const pathD = `M ${source.x} ${source.y + 25} C ${source.x} ${cy1}, ${target.x} ${cy2}, ${target.x} ${target.y - 25}`;

              const isEdgeHighlighted = (hoveredNode === edge.from || hoveredNode === edge.to || selectedNode === edge.from || selectedNode === edge.to);

              return (
                <g key={`edge-${idx}`}>
                  {/* Background Path */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={edge.active ? (isEdgeHighlighted ? '#dc2626' : '#f87171') : (isEdgeHighlighted ? '#3b82f6' : '#cbd5e1')}
                    strokeWidth={edge.active ? (isEdgeHighlighted ? '3' : '2.5') : '1.5'}
                    markerEnd={edge.active ? "url(#arrow-active)" : "url(#arrow)"}
                    strokeDasharray={edge.active ? '6,4' : 'none'}
                    className="transition-colors duration-200"
                  />

                  {/* Animated Flow Pulse along Disruption Path */}
                  {edge.active && (
                    <circle r="3.5" fill="#ef4444">
                      <animateMotion
                        path={pathD}
                        dur="2.4s"
                        repeatCount="indefinite"
                        rotate="auto"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Render Nodes */}
            {nodes.map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNode === node.id;
              const isHovered = hoveredNode === node.id;

              // Color coding
              let borderCol = 'stroke-slate-300';
              let bgCol = '#ffffff';
              let textCol = 'fill-slate-900';
              let badgeBg = 'fill-slate-100';
              let badgeText = 'fill-slate-600';

              if (node.category === 'PROCESSING') {
                bgCol = 'url(#engineGrad)';
                borderCol = 'stroke-blue-400';
                textCol = 'fill-white';
              } else if (node.status === 'CRITICAL') {
                borderCol = isSelected || isHovered ? 'stroke-red-600' : 'stroke-red-300';
                bgCol = '#fef2f2';
                badgeBg = 'fill-red-100';
                badgeText = 'fill-red-700';
              } else if (node.status === 'WARNING') {
                borderCol = isSelected || isHovered ? 'stroke-amber-600' : 'stroke-amber-300';
                bgCol = '#fffbeb';
                badgeBg = 'fill-amber-100';
                badgeText = 'fill-amber-700';
              } else if (node.category === 'ACTION') {
                borderCol = 'stroke-emerald-300';
                bgCol = '#f0fdf4';
                badgeBg = 'fill-emerald-100';
                badgeText = 'fill-emerald-700';
              }

              const width = node.category === 'PROCESSING' ? 220 : 190;
              const height = node.category === 'PROCESSING' ? 52 : 46;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedNode(isSelected ? null : node.id)}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-pointer transition-all duration-200"
                >
                  {/* Outer Glow / Halo on Select */}
                  {(isSelected || isHovered) && (
                    <rect
                      x={-width / 2 - 4}
                      y={-height / 2 - 4}
                      width={width + 8}
                      height={height + 8}
                      rx="14"
                      fill="none"
                      stroke={node.category === 'PROCESSING' ? '#3b82f6' : (node.status === 'CRITICAL' ? '#ef4444' : '#3b82f6')}
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  )}

                  {/* Node Main Container Card */}
                  <rect
                    x={-width / 2}
                    y={-height / 2}
                    width={width}
                    height={height}
                    rx="10"
                    fill={bgCol}
                    className={borderCol}
                    strokeWidth={isSelected ? '2' : '1.5'}
                    filter="drop-shadow(0 1px 2px rgba(0,0,0,0.05))"
                  />

                  {/* Node Header Label & Subtitle Text inside SVG */}
                  <text
                    x={-width / 2 + 38}
                    y={-height / 2 + 18}
                    className={`font-bold text-[11px] ${node.category === 'PROCESSING' ? 'fill-white' : 'fill-slate-900'}`}
                  >
                    {node.label}
                  </text>

                  <text
                    x={-width / 2 + 38}
                    y={-height / 2 + 32}
                    className={`text-[9px] font-medium ${node.category === 'PROCESSING' ? 'fill-blue-100' : 'fill-slate-500'}`}
                  >
                    {node.code}
                  </text>

                  {/* Icon Container */}
                  <foreignObject
                    x={-width / 2 + 8}
                    y={-height / 2 + 8}
                    width="26"
                    height="26"
                  >
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center ${
                      node.category === 'PROCESSING' 
                        ? 'bg-white/20 text-white' 
                        : (node.status === 'CRITICAL' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600')
                    }`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Node Telemetry Inspector Drawer */}
      {selectedNodeObj && (
        <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs animate-fadeIn">
          <div className="flex items-center justify-between mb-3 border-b border-slate-200/60 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{selectedNodeObj.label} ({selectedNodeObj.code})</h4>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{selectedNodeObj.category} NODE TELEMETRY</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedNode(null)}
              className="text-slate-400 hover:text-slate-700 font-bold px-2 py-1"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-3 rounded-lg border border-slate-200">
            {Object.entries(selectedNodeObj.details).map(([key, val]) => (
              <div key={key}>
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">{key}</span>
                <span className="font-bold text-slate-800 mt-0.5 block">{val}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
