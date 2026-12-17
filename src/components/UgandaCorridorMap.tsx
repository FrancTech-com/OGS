import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { BranchLocation } from '../data/ogsData';
import { useCms } from '../context/CmsContext';

interface UgandaCorridorMapProps {
  activeBranchId: string;
  onSelectBranch: (id: string) => void;
  visibleBranchIds: string[];
  heightClass?: string;
  initialFocus?: 'uganda' | 'parombo';
}

type TileLayerMode = 'road' | 'osm' | 'satellite';

const TILE_LAYERS: Record<TileLayerMode, { url: string; attribution: string; label: string }> = {
  road: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, TomTom, GIS User Community',
    label: 'Road Map',
  },
  osm: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    label: 'Detailed Streets',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics',
    label: 'Satellite',
  },
};

const CORRIDOR_CHAINS: Array<{ ids: string[]; crossBorder?: boolean }> = [
  { ids: ['parombo', 'nebbi', 'arua'] },
  { ids: ['arua', 'south-sudan-corridor'], crossBorder: true },
  { ids: ['parombo', 'paidha', 'goli'] },
  { ids: ['paidha', 'drc-corridor'], crossBorder: true },
  { ids: ['parombo', 'panyimur', 'dei'] },
  { ids: ['nebbi', 'pakwach', 'bweyale', 'soroti'] },
  { ids: ['pakwach', 'buliisa', 'masindi', 'fort-portal'] },
  { ids: ['bweyale', 'masindi'] },
];

export const UgandaCorridorMap: React.FC<UgandaCorridorMapProps> = ({
  activeBranchId,
  onSelectBranch,
  visibleBranchIds,
  heightClass = 'h-[470px] sm:h-[520px]',
  initialFocus = 'uganda',
}) => {
  const {
    state: { branches, company },
  } = useCms();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const hasInteractedRef = useRef(false);

  const [tileMode, setTileMode] = useState<TileLayerMode>('road');

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialCenter: [number, number] =
      initialFocus === 'parombo'
        ? [company.hqCoords.lat, company.hqCoords.lng]
        : [2.15, 31.65];
    const initialZoom = initialFocus === 'parombo' ? 11 : 7;

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      minZoom: 6,
      maxZoom: 16,
      scrollWheelZoom: false,
    });

    tileLayerRef.current = L.tileLayer(TILE_LAYERS.road.url, {
      attribution: TILE_LAYERS.road.attribution,
      maxZoom: 19,
    }).addTo(map);

    routeLayerRef.current = L.layerGroup().addTo(map);
    markersGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, [initialFocus]);

  // Dynamically render routes and branch pins whenever CMS branches change
  useEffect(() => {
    const map = mapRef.current;
    const routeGroup = routeLayerRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !routeGroup || !markersGroup) return;

    routeGroup.clearLayers();
    markersGroup.clearLayers();
    markersRef.current.clear();

    const branchById = new Map<string, BranchLocation>(branches.map((b) => [b.id, b]));
    const hq = branches.find((b) => b.isHQ) ?? branches[0];
    const chainedIds = new Set<string>();

    CORRIDOR_CHAINS.forEach((chain) => {
      const latlngs = chain.ids
        .map((id) => branchById.get(id))
        .filter((b): b is BranchLocation => Boolean(b))
        .map((b) => {
          chainedIds.add(b.id);
          return [b.lat, b.lng] as [number, number];
        });

      if (latlngs.length >= 2) {
        L.polyline(latlngs, {
          color: chain.crossBorder ? '#C21C22' : '#0E310B',
          weight: chain.crossBorder ? 2.5 : 3,
          opacity: chain.crossBorder ? 0.8 : 0.72,
          dashArray: chain.crossBorder ? '7, 7' : undefined,
        }).addTo(routeGroup);
      }
    });

    // Connect any newly created CMS branch back to Parombo HQ
    if (hq) {
      branches.forEach((b) => {
        if (!chainedIds.has(b.id) && b.id !== hq.id) {
          L.polyline(
            [
              [hq.lat, hq.lng],
              [b.lat, b.lng],
            ],
            {
              color: b.region === 'cross-border' ? '#C21C22' : '#1E5818',
              weight: 2.2,
              opacity: 0.7,
              dashArray: '5, 5',
            }
          ).addTo(routeGroup);
        }
      });
    }

    branches.forEach((branch) => {
      const isHQ = Boolean(branch.isHQ);
      const isCrossBorder = branch.region === 'cross-border';

      const marker = L.circleMarker([branch.lat, branch.lng], {
        radius: isHQ ? 10 : 7,
        fillColor: isHQ ? '#EAB938' : isCrossBorder ? '#C21C22' : '#0E310B',
        color: isHQ ? '#0E310B' : '#FFFFFF',
        weight: isHQ ? 3 : 2,
        fillOpacity: 1,
      }).addTo(markersGroup);

      if (isHQ) {
        marker.bindTooltip('Parombo HQ & Plant', {
          permanent: true,
          direction: 'top',
          offset: [0, -10],
          className: 'ogs-map-tooltip',
        });
      } else {
        marker.bindTooltip(branch.name, {
          direction: 'top',
          offset: [0, -8],
        });
      }

      const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`;
      marker.bindPopup(`
        <div style="min-width: 200px;">
          <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #1E5818;">
            ${branch.regionLabel}
          </div>
          <div style="font-family: Montserrat, sans-serif; font-size: 14px; font-weight: 700; color: #0E310B; margin-top: 2px;">
            ${branch.name}
          </div>
          <div style="font-size: 12px; font-weight: 600; color: #A87914; margin-top: 3px;">
            ${branch.role}
          </div>
          <div style="font-size: 11px; color: #4A5349; margin-top: 4px;">
            ${branch.addressNote}
          </div>
          <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer"
             style="display: inline-block; margin-top: 8px; font-size: 11px; font-weight: 700; color: #0E310B; text-decoration: underline;">
            Open in Google Maps
          </a>
        </div>
      `);

      marker.on('click', () => {
        hasInteractedRef.current = true;
        onSelectBranch(branch.id);
      });

      markersRef.current.set(branch.id, marker);
    });
  }, [branches]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = TILE_LAYERS[tileMode];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 19,
    }).addTo(map);
  }, [tileMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const visibleSet = new Set(visibleBranchIds);

    branches.forEach((branch) => {
      const marker = markersRef.current.get(branch.id);
      if (!marker) return;

      const isVisible = visibleSet.has(branch.id);
      const isSelected = branch.id === activeBranchId;
      const isHQ = Boolean(branch.isHQ);
      const isCrossBorder = branch.region === 'cross-border';

      marker.setStyle({
        radius: isSelected ? 11 : isHQ ? 9.5 : 6.5,
        fillColor: isHQ ? '#EAB938' : isCrossBorder ? '#C21C22' : isSelected ? '#EAB938' : '#0E310B',
        color: isSelected ? '#0E310B' : isHQ ? '#0E310B' : '#FFFFFF',
        weight: isSelected ? 3 : 2,
        opacity: isVisible ? 1 : 0.25,
        fillOpacity: isVisible ? 1 : 0.2,
      });

      if (isSelected && hasInteractedRef.current) {
        map.flyTo([branch.lat, branch.lng], isHQ ? 11 : 9, {
          duration: 0.9,
        });
        marker.openPopup();
      }
    });
  }, [activeBranchId, visibleBranchIds, branches]);

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.closePopup();
    map.flyTo([2.15, 31.65], 7, { duration: 0.8 });
  };

  const handleFocusParombo = () => {
    const map = mapRef.current;
    if (!map) return;
    hasInteractedRef.current = true;
    onSelectBranch('parombo');
    map.flyTo([company.hqCoords.lat, company.hqCoords.lng], 12, { duration: 0.9 });
    markersRef.current.get('parombo')?.openPopup();
  };

  const prevActiveRef = useRef(activeBranchId);
  useEffect(() => {
    if (prevActiveRef.current !== activeBranchId) {
      hasInteractedRef.current = true;
      prevActiveRef.current = activeBranchId;
      const branch = branches.find((b) => b.id === activeBranchId);
      const map = mapRef.current;
      if (branch && map) {
        map.flyTo([branch.lat, branch.lng], branch.isHQ ? 11 : 9, { duration: 0.9 });
        markersRef.current.get(branch.id)?.openPopup();
      }
    }
  }, [activeBranchId, branches]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D9D4C9] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DFD6] bg-[#F8F7F4] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['road', 'osm', 'satellite'] as TileLayerMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTileMode(mode)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                tileMode === mode
                  ? 'bg-[#0E310B] text-white'
                  : 'bg-white text-[#353D34] ring-1 ring-[#D9D4C9] hover:bg-[#F1EFE9]'
              }`}
            >
              {TILE_LAYERS[mode].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleFocusParombo}
            className="cursor-pointer rounded-lg bg-[#EAB938]/20 px-3 py-1.5 text-xs font-bold text-[#0E310B] transition-colors hover:bg-[#EAB938]/35"
          >
            Zoom to Parombo HQ
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#353D34] ring-1 ring-[#D9D4C9] transition-colors hover:bg-[#F1EFE9]"
          >
            Full Uganda View
          </button>
        </div>
      </div>

      <div ref={containerRef} className={`w-full ${heightClass}`} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3DFD6] bg-[#F8F7F4] px-4 py-2.5 text-xs text-[#5E675C]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#181C17]">
            <span className="h-3 w-3 rounded-full border-2 border-[#0E310B] bg-[#EAB938]" />
            Parombo HQ &amp; Plant
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#181C17]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0E310B]" />
            Uganda Branch Depot
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#181C17]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C21C22]" />
            Cross-Border Export Corridor
          </span>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${company.hqCoords.lat},${company.hqCoords.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#0E310B] underline underline-offset-4 hover:text-[#1E5818]"
        >
          Directions to Parombo HQ
        </a>
      </div>
    </div>
  );
};
