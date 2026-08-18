import React from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Truck, Navigation, Clock, User, Phone, MapPin, AlertCircle } from 'lucide-react';

// Custom Truck Leaflet DivIcons
const createTruckIcon = (color: string, label: string) => {
  return L.divIcon({
    className: 'custom-truck-marker',
    html: `
      <div class="relative group cursor-pointer">
        <div class="w-8 h-8 rounded-full ${color} text-white flex items-center justify-center shadow-md border-2 border-white transform transition-transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
        </div>
        <div class="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white font-bold text-[10px] px-1.5 py-0.5 rounded shadow whitespace-nowrap">
          ${label}
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

interface ShipmentData {
  id: number;
  trackingNumber: string;
  originCity: string;
  destCity: string;
  currentLat: number;
  currentLng: number;
  currentSpeed: number;
  delayMinutes: number;
  status: string;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
}

interface LiveMapProps {
  shipments: ShipmentData[];
  selectedShipmentId: number;
  onSelectShipment: (id: number) => void;
  onTriggerDelay?: (shipmentId: number, delayValue: number) => void;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  shipments,
  selectedShipmentId,
  onSelectShipment,
  onTriggerDelay,
}) => {
  // Routes coordinates for India polyline map
  const routeMumDel: [number, number][] = [
    [19.0760, 72.8777], // Mumbai
    [19.9975, 73.7898], // Nashik
    [22.7196, 75.8577], // Indore
    [23.2599, 77.4126], // Bhopal
    [25.4484, 78.5685], // Jhansi
    [27.1767, 78.0081], // Agra
    [28.7041, 77.1025], // Delhi
  ];

  const routeKolBlr: [number, number][] = [
    [22.5726, 88.3639], // Kolkata
    [17.6868, 83.2185], // Vizag
    [13.0827, 80.2707], // Chennai
    [12.9716, 77.5946], // Bengaluru
  ];

  const routeHydAhm: [number, number][] = [
    [17.3850, 78.4867], // Hyderabad
    [18.5204, 73.8567], // Pune
    [23.0225, 72.5714], // Ahmedabad
  ];

  const routeChePun: [number, number][] = [
    [13.0827, 80.2707], // Chennai
    [15.3173, 75.7139], // Hubballi
    [18.5204, 73.8567], // Pune
  ];

  const routeJaiLuc: [number, number][] = [
    [26.9124, 75.7873], // Jaipur
    [27.1767, 78.0081], // Agra
    [26.8467, 80.9462], // Lucknow
  ];

  const heroShipment = shipments.find(s => s.trackingNumber === 'SHP-1042') || shipments[0];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col h-[520px]">
      {/* Map Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-900 text-base">Live Shipment Map</h3>
          <span className="flex items-center gap-1 bg-emerald-100 text-emerald-700 text-[11px] font-semibold px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
            Live
          </span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>On Time</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>At Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span>Delayed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span>Delivered</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 w-full rounded-lg overflow-hidden relative border border-slate-200">
        <MapContainer
          center={[22.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Polyline Routes */}
          <Polyline positions={routeMumDel} pathOptions={{ color: heroShipment?.delayMinutes >= 60 ? '#EF4444' : '#2563EB', weight: 4, dashArray: '6, 8' }} />
          <Polyline positions={routeKolBlr} pathOptions={{ color: '#10B981', weight: 3, dashArray: '4, 6' }} />
          <Polyline positions={routeHydAhm} pathOptions={{ color: '#F59E0B', weight: 3, dashArray: '4, 6' }} />
          <Polyline positions={routeChePun} pathOptions={{ color: '#10B981', weight: 3, dashArray: '4, 6' }} />
          <Polyline positions={routeJaiLuc} pathOptions={{ color: '#10B981', weight: 3, dashArray: '4, 6' }} />

          {/* Vehicle Markers */}
          {shipments.map((shp) => {
            let color = 'bg-emerald-500';
            if (shp.delayMinutes >= 60 || shp.status === 'DELAYED') color = 'bg-red-500';
            else if (shp.delayMinutes > 0) color = 'bg-amber-500';
            else if (shp.status === 'DELIVERED') color = 'bg-blue-600';

            return (
              <Marker
                key={shp.id}
                position={[shp.currentLat, shp.currentLng]}
                icon={createTruckIcon(color, shp.trackingNumber)}
                eventHandlers={{
                  click: () => onSelectShipment(shp.id),
                }}
              >
                <Popup className="custom-leaflet-popup">
                  <div className="bg-white p-3 rounded-lg text-slate-900 font-sans shadow-lg">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{shp.trackingNumber}</h4>
                        <p className="text-xs text-slate-500 font-medium">{shp.originCity} → {shp.destCity}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        shp.delayMinutes >= 60 ? 'bg-red-100 text-red-700' : (shp.delayMinutes > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')
                      }`}>
                        {shp.delayMinutes >= 60 ? 'High Risk' : (shp.delayMinutes > 0 ? 'At Risk' : 'On Time')}
                      </span>
                    </div>

                    {/* ETA Details */}
                    <div className="space-y-1.5 text-xs text-slate-600 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Predicted ETA:</span>
                        <span className="font-bold text-slate-900">May 24, 18:45</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Delay:</span>
                        <span className={`font-bold ${shp.delayMinutes > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                          {shp.delayMinutes > 0 ? `+${shp.delayMinutes} min` : 'On Time'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Transporter:</span>
                        <span className="font-semibold text-slate-800">Blue Dart Logistics</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Driver:</span>
                        <span className="font-medium text-slate-700">{shp.driverName}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Current Location:</span>
                        <span className="font-medium text-slate-800">Near Bhopal, MP</span>
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={() => onSelectShipment(shp.id)}
                      className="w-full bg-blue-600 text-white font-semibold text-xs py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-2xs"
                    >
                      View Details & Impact
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
};
