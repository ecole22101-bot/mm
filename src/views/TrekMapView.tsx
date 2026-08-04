import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Compass, Shield, Footprints, Layers, Sparkles, Search, Filter, X, CheckCircle2 } from 'lucide-react';
import L from 'leaflet';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useMap } from '@vis.gl/react-google-maps';
import { CheckpointRecord } from '../offline/database';

interface TrekMapViewProps {
  checkpoints: CheckpointRecord[];
  onSelectCheckpoint: (id: number) => void;
}

// GPS coordinates for Dakar ODD Trek Route (Place du Souvenir to Almadies & Ngor)
const DAKAR_TREK_POINTS: Record<number, { lat: number; lng: number; label: string }> = {
  1: { lat: 14.6852, lng: -17.4671, label: "Place du Souvenir Africain (ODD 1)" },
  2: { lat: 14.6910, lng: -17.4685, label: "Corniche Ouest (ODD 2)" },
  3: { lat: 14.6965, lng: -17.4710, label: "Fann Résidence (ODD 3)" },
  4: { lat: 14.7040, lng: -17.4735, label: "UCAD Université (ODD 4)" },
  5: { lat: 14.7120, lng: -17.4780, label: "Mermoz Jeunesse (ODD 5)" },
  6: { lat: 14.7200, lng: -17.4830, label: "Ouakam - Mamelles (ODD 6)" },
  7: { lat: 14.7350, lng: -17.4900, label: "Pointe des Almadies (ODD 7)" },
  8: { lat: 14.7450, lng: -17.4850, label: "Village de Ngor (ODD 8)" },
};

// Fallback generator for remaining ODD points up to 17
for (let i = 9; i <= 17; i++) {
  DAKAR_TREK_POINTS[i] = {
    lat: 14.7450 + (i - 8) * 0.004,
    lng: -17.4850 + (i - 8) * 0.003,
    label: `Etape ODD ${i}`,
  };
}

const DEFAULT_CENTER = { lat: 14.7080, lng: -17.4750 };

// Component for Google Maps polyline
function GoogleRoutePolyline({ path }: { path: Array<{ lat: number; lng: number }> }) {
  const map = useMap();
  useEffect(() => {
    if (!map || typeof google === 'undefined' || !google.maps) return;
    const polyline = new google.maps.Polyline({
      path,
      geodesic: true,
      strokeColor: '#006097',
      strokeOpacity: 0.9,
      strokeWeight: 4,
      map,
    });
    return () => polyline.setMap(null);
  }, [map, path]);
  return null;
}

// Interactive OpenStreetMap / MapTiler Simulation Map using Leaflet
function LeafletOpenStreetMap({
  checkpoints,
  onSelectCheckpoint,
  userPosition,
}: {
  checkpoints: CheckpointRecord[];
  onSelectCheckpoint: (id: number) => void;
  userPosition: { lat: number; lng: number };
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet map instance
    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current).setView([DEFAULT_CENTER.lat, DEFAULT_CENTER.lng], 13);
      
      // OpenStreetMap Tiles (free, zero-config simulation map)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors | UNFPA Sénégal',
        maxZoom: 19,
      }).addTo(map);

      leafletMapRef.current = map;
    }

    const map = leafletMapRef.current;

    // Clear existing markers/layers except tileLayer
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    // Draw route polyline
    const routeCoords: [number, number][] = checkpoints.map((cp) => {
      const pt = DAKAR_TREK_POINTS[cp.id] || { lat: 14.6852, lng: -17.4671 };
      return [pt.lat, pt.lng];
    });

    if (routeCoords.length > 0) {
      L.polyline(routeCoords, {
        color: '#006097',
        weight: 4,
        opacity: 0.85,
        dashArray: '6, 6',
      }).addTo(map);
    }

    // Add Checkpoint Markers
    checkpoints.forEach((cp) => {
      const pt = DAKAR_TREK_POINTS[cp.id] || { lat: 14.6852, lng: -17.4671 };
      const isDone = cp.isCompleted;

      const markerHtml = `
        <div style="
          background-color: ${isDone ? '#00875a' : '#006097'};
          color: white;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 11px;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        ">
          ${cp.oddNumber}
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-leaflet-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([pt.lat, pt.lng], { icon: customIcon }).addTo(map);

      const popupContent = `
        <div style="text-align: center; padding: 4px; font-family: system-ui;">
          <span style="background: #e6f3fa; color: #006097; padding: 2px 8px; border-radius: 12px; font-size: 10px; font-weight: bold;">ODD ${cp.oddNumber}</span>
          <h4 style="margin: 4px 0 2px 0; font-size: 13px; font-weight: 800;">${cp.title}</h4>
          <p style="margin: 0 0 8px 0; font-size: 11px; color: #666;">${cp.subtitle}</p>
          <button id="cp-btn-${cp.id}" style="background: #006097; color: white; border: none; padding: 4px 10px; border-radius: 8px; font-weight: bold; font-size: 11px; cursor: pointer;">
            Accéder au Quiz & Valider
          </button>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`cp-btn-${cp.id}`);
        if (btn) {
          btn.onclick = () => onSelectCheckpoint(cp.id);
        }
      });
    });

    // Add User Current Position Marker
    const userMarkerHtml = `
      <div style="
        background-color: #ffba4b;
        color: #1b1b1b;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 3px solid white;
        box-shadow: 0 0 0 4px rgba(255,186,75,0.4);
      ">
        📍
      </div>
    `;
    const userIcon = L.divIcon({
      html: userMarkerHtml,
      className: 'user-leaflet-marker',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    L.marker([userPosition.lat, userPosition.lng], { icon: userIcon })
      .addTo(map)
      .bindPopup("<b>Votre position GPS simulée</b><br/>En marche sur le parcours Dakar ODD.");

  }, [checkpoints, onSelectCheckpoint, userPosition]);

  return <div ref={mapContainerRef} className="w-full h-96 rounded-2xl z-0" />;
}

export const TrekMapView: React.FC<TrekMapViewProps> = ({
  checkpoints,
  onSelectCheckpoint,
}) => {
  const [simulatedSteps, setSimulatedSteps] = useState(4250);
  const [selectedCpId, setSelectedCpId] = useState<number | null>(null);
  const [mapEngine, setMapEngine] = useState<'osm' | 'google' | 'tactical'>('osm');
  const [userPosIndex, setUserPosIndex] = useState(2); // starts near Fann/UCAD
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const API_KEY =
    process.env.GOOGLE_MAPS_PLATFORM_KEY ||
    (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
    (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
    '';

  const hasGoogleKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';
  const completedCount = checkpoints.filter((c) => c.isCompleted).length;

  const handleSimulateWalk = () => {
    setSimulatedSteps((prev) => prev + 250);
    setUserPosIndex((prev) => (prev + 1) % Object.keys(DAKAR_TREK_POINTS).length);
  };

  const currentCoords = DAKAR_TREK_POINTS[userPosIndex + 1] || DAKAR_TREK_POINTS[1];

  // Build trail coordinate list for polyline
  const trailCoordinates = checkpoints.map((cp) => {
    const coords = DAKAR_TREK_POINTS[cp.id] || {
      lat: 14.6852 + cp.id * 0.008,
      lng: -17.4671 - cp.id * 0.002,
    };
    return coords;
  });

  const selectedCheckpoint = checkpoints.find((c) => c.id === selectedCpId);
  const selectedCoords = selectedCheckpoint
    ? DAKAR_TREK_POINTS[selectedCheckpoint.id] || { lat: 14.6852, lng: -17.4671 }
    : null;

  const filteredCheckpoints = checkpoints.filter((cp) => {
    const matchesStatus =
      filterStatus === 'all'
        ? true
        : filterStatus === 'completed'
        ? cp.isCompleted
        : !cp.isCompleted;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === '' ||
      cp.title.toLowerCase().includes(query) ||
      cp.subtitle.toLowerCase().includes(query) ||
      `odd ${cp.oddNumber}`.includes(query) ||
      `${cp.oddNumber}` === query;

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* Header Title */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-black text-[#1b1b1b] flex items-center justify-center space-x-2">
          <MapPin className="w-6 h-6 text-[#006097]" />
          <span>Carte du Trek ODD Dakar</span>
        </h1>
        <p className="text-xs text-[#404851]">
          Itinéraire GPS interactif OpenStreetMap / MapTiler en direct
        </p>
      </div>

      {/* Map Engine Switcher Tabs */}
      <div className="bg-[#f3f3f3] p-1 rounded-2xl flex items-center space-x-1 border border-[#e2e2e2]">
        <button
          onClick={() => setMapEngine('osm')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1 ${
            mapEngine === 'osm'
              ? 'bg-[#006097] text-white shadow-xs'
              : 'text-[#404851] hover:bg-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Carte OpenStreetMap</span>
        </button>
        <button
          onClick={() => setMapEngine('google')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1 ${
            mapEngine === 'google'
              ? 'bg-[#006097] text-white shadow-xs'
              : 'text-[#404851] hover:bg-white'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Google Maps</span>
        </button>
        <button
          onClick={() => setMapEngine('tactical')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1 ${
            mapEngine === 'tactical'
              ? 'bg-[#006097] text-white shadow-xs'
              : 'text-[#404851] hover:bg-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Tactique</span>
        </button>
      </div>

      {/* GPS Walk Tracker & Simulator Box */}
      <div className="bg-white rounded-2xl p-4 border border-[#e2e2e2] shadow-xs flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#006097] text-white flex items-center justify-center shadow-xs">
            <Footprints className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-black text-[#404851] uppercase block tracking-wider">
              Simulation GPS & Marche
            </span>
            <span className="text-sm font-black text-[#1b1b1b]">
              {(simulatedSteps * 0.00075).toFixed(2)} km ({simulatedSteps.toLocaleString('fr-FR')} pas)
            </span>
          </div>
        </div>

        <button
          onClick={handleSimulateWalk}
          className="bg-[#00875a] hover:bg-[#00704a] text-white font-black text-xs px-3.5 py-2 rounded-xl transition-all shadow-xs flex items-center space-x-1"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Avancer GPS</span>
        </button>
      </div>

      {/* MAP DISPLAY AREA */}
      <div className="bg-white rounded-3xl border border-[#e2e2e2] shadow-md overflow-hidden relative">
        {/* 1. OpenStreetMap Leaflet Engine */}
        {mapEngine === 'osm' && (
          <div className="relative">
            <LeafletOpenStreetMap
              checkpoints={checkpoints}
              onSelectCheckpoint={onSelectCheckpoint}
              userPosition={currentCoords}
            />
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#e2e2e2] shadow-sm text-xs font-black text-[#1b1b1b] flex items-center space-x-2 z-10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00875a] animate-pulse" />
              <span>OpenStreetMap • {completedCount} / 17 Bornes</span>
            </div>
          </div>
        )}

        {/* 2. Google Maps API Engine */}
        {mapEngine === 'google' && (
          <div>
            {!hasGoogleKey ? (
              <div className="p-6 text-center space-y-3 bg-slate-50">
                <div className="w-12 h-12 bg-[#e6f3fa] text-[#006097] rounded-full flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-[#1b1b1b]">Google Maps exige une clé API</h3>
                <p className="text-xs text-[#404851] max-w-xs mx-auto">
                  Basculez sur l'onglet <strong>OpenStreetMap</strong> pour visualiser la carte interactive immédiatement sans configuration!
                </p>
                <button
                  onClick={() => setMapEngine('osm')}
                  className="bg-[#006097] text-white text-xs font-black px-4 py-2 rounded-xl hover:bg-[#004e7c]"
                >
                  Voir Carte OpenStreetMap Gratuite
                </button>
              </div>
            ) : (
              <div className="h-96 w-full relative">
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={DEFAULT_CENTER}
                    defaultZoom={12}
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <GoogleRoutePolyline path={trailCoordinates} />
                    {checkpoints.map((cp) => {
                      const coords = DAKAR_TREK_POINTS[cp.id] || { lat: 14.6852, lng: -17.4671 };
                      return (
                        <AdvancedMarker
                          key={cp.id}
                          position={coords}
                          title={`ODD ${cp.oddNumber}`}
                          onClick={() => setSelectedCpId(cp.id)}
                        >
                          <Pin
                            background={cp.isCompleted ? '#00875a' : '#006097'}
                            borderColor="#ffffff"
                            glyphColor="#ffffff"
                            glyph={`${cp.oddNumber}`}
                          />
                        </AdvancedMarker>
                      );
                    })}

                    {selectedCheckpoint && selectedCoords && (
                      <InfoWindow
                        position={selectedCoords}
                        onCloseClick={() => setSelectedCpId(null)}
                      >
                        <div className="p-2 text-center max-w-xs space-y-2">
                          <span className="text-[10px] bg-[#e6f3fa] text-[#006097] px-2 py-0.5 rounded-full font-black uppercase">
                            ODD {selectedCheckpoint.oddNumber}
                          </span>
                          <h4 className="font-extrabold text-xs text-[#1b1b1b]">
                            {selectedCheckpoint.title}
                          </h4>
                          <button
                            onClick={() => onSelectCheckpoint(selectedCheckpoint.id)}
                            className="w-full bg-[#006097] text-white text-[11px] font-black py-1 px-3 rounded-lg"
                          >
                            Quiz
                          </button>
                        </div>
                      </InfoWindow>
                    )}
                  </Map>
                </APIProvider>
              </div>
            )}
          </div>
        )}

        {/* 3. Tactical Schematic View */}
        {mapEngine === 'tactical' && (
          <div className="relative bg-[#dce7eb] rounded-3xl p-6 border-2 border-[#bfc7d2] shadow-inner h-96 overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#006097_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 flex items-center justify-between bg-white/90 backdrop-blur-xs p-2.5 rounded-2xl border border-[#e2e2e2] shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#1b1b1b]">
                <Compass className="w-4 h-4 text-[#006097]" />
                <span>Parcours ODD Dakar (Place du Souvenir - Almadies)</span>
              </div>
              <span className="bg-[#00875a] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {completedCount} / 17 Bornes
              </span>
            </div>

            <div className="relative z-10 my-auto grid grid-cols-4 gap-3 py-4">
              {checkpoints.slice(0, 8).map((cp) => (
                <button
                  key={cp.id}
                  onClick={() => onSelectCheckpoint(cp.id)}
                  className={`p-2 rounded-2xl border text-center shadow-md transition-transform active:scale-95 ${
                    cp.isCompleted
                      ? 'bg-[#00875a] text-white border-white'
                      : 'bg-white text-[#1b1b1b] border-[#006097]'
                  }`}
                >
                  <Shield className="w-4 h-4 mx-auto mb-1 fill-current" />
                  <span className="text-[10px] font-extrabold block">ODD {cp.oddNumber}</span>
                </button>
              ))}
            </div>

            <div className="relative z-10 bg-[#1b1b1b] text-white p-2.5 rounded-2xl flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-2">
                <Navigation className="w-4 h-4 text-[#ffba4b] animate-pulse" />
                <span>GPS Simulée: {currentCoords.lat.toFixed(4)}, {currentCoords.lng.toFixed(4)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* List of Checkpoints with Filter & Search */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-[#404851] uppercase tracking-wider flex items-center space-x-1.5">
            <Filter className="w-3.5 h-3.5 text-[#006097]" />
            <span>Bornes ODD du Parcours</span>
          </h3>
          <span className="text-[11px] font-extrabold text-[#707882]">
            {filteredCheckpoints.length} / {checkpoints.length} affichées
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#707882] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un ODD (ex: Eau, Éducation, 5)..."
            className="w-full bg-white border border-[#e2e2e2] rounded-xl pl-9 pr-8 py-2 text-xs font-medium focus:outline-none focus:border-[#006097] transition-all shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#707882] hover:text-[#1b1b1b]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status Filter Buttons */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setFilterStatus('pending')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-extrabold transition-all border ${
              filterStatus === 'pending'
                ? 'bg-[#006097] text-white border-[#006097]'
                : 'bg-white text-[#404851] border-[#e2e2e2] hover:bg-slate-50'
            }`}
          >
            À visiter ({checkpoints.filter((c) => !c.isCompleted).length})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-extrabold transition-all border ${
              filterStatus === 'completed'
                ? 'bg-[#00875a] text-white border-[#00875a]'
                : 'bg-white text-[#404851] border-[#e2e2e2] hover:bg-slate-50'
            }`}
          >
            Validées ({completedCount})
          </button>
          <button
            onClick={() => setFilterStatus('all')}
            className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition-all border ${
              filterStatus === 'all'
                ? 'bg-[#1b1b1b] text-white border-[#1b1b1b]'
                : 'bg-white text-[#404851] border-[#e2e2e2] hover:bg-slate-50'
            }`}
          >
            Toutes ({checkpoints.length})
          </button>
        </div>

        {/* Checkpoint Cards List */}
        <div className="space-y-2 max-h-[380px] overflow-y-auto no-scrollbar pr-0.5">
          {filteredCheckpoints.length === 0 ? (
            <div className="p-6 text-center bg-white rounded-2xl border border-dashed border-[#e2e2e2] space-y-1">
              <p className="text-xs font-bold text-[#404851]">Aucune borne ODD trouvée</p>
              <p className="text-[11px] text-[#707882]">Essayez de modifier votre recherche ou votre filtre.</p>
            </div>
          ) : (
            filteredCheckpoints.map((cp) => (
              <button
                key={cp.id}
                onClick={() => onSelectCheckpoint(cp.id)}
                className="w-full bg-white p-3 rounded-2xl border border-[#e2e2e2] flex items-center justify-between text-left hover:border-[#006097] transition-all shadow-2xs"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                      cp.isCompleted ? 'bg-[#e6f7f0] text-[#00875a]' : 'bg-[#e6f3fa] text-[#006097]'
                    }`}
                  >
                    {cp.oddNumber}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-extrabold text-xs text-[#1b1b1b] block truncate">{cp.title}</span>
                    <span className="text-[10px] text-[#707882] block truncate">{cp.subtitle}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg shrink-0 ml-2 ${
                    cp.isCompleted
                      ? 'bg-[#e6f7f0] text-[#00875a]'
                      : 'bg-[#f3f3f3] text-[#1b1b1b]'
                  }`}
                >
                  {cp.isCompleted ? '✓ Validé' : 'À visiter'}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
