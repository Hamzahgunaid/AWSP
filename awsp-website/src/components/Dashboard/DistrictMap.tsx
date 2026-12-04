'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';

// Leaflet writes colours into SVG attributes. Resolve the brand token to its
// value so the colour does not depend on var() support in those attributes.
function cssVar(value: string): string {
  const m = /^var\((--[a-z0-9-]+)\)$/.exec(value);
  if (!m || typeof window === 'undefined') return value;
  return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || value;
}

interface DistrictMapProps {
  hoveredDistrict: string | null;
  onHover: (name: string | null) => void;
  metric: 'count' | 'investment' | 'sector';
  locale: string;
}

const DISTRICT_DATA: Record<string, {
  count: number;
  inv: string;
  invNum: number;
  lat: number;
  lng: number;
  ar: string;
}> = {
  'Al-Mansoura':   { count: 34, inv: '$9.4M',  invNum: 9.4,  lat: 12.804, lng: 45.042, ar: 'المنصورة' },
  'Al-Buraiqeh':   { count: 33, inv: '$8.1M',  invNum: 8.1,  lat: 12.793, lng: 45.092, ar: 'البريقة' },
  'Sheikh Othman': { count: 31, inv: '$7.8M',  invNum: 7.8,  lat: 12.840, lng: 45.035, ar: 'الشيخ عثمان' },
  'Khormaksar':    { count: 28, inv: '$7.2M',  invNum: 7.2,  lat: 12.822, lng: 44.978, ar: 'خورمكسر' },
  'Crater':        { count: 21, inv: '$5.1M',  invNum: 5.1,  lat: 12.775, lng: 45.005, ar: 'كريتر' },
  'Al-Mualla':     { count: 19, inv: '$4.8M',  invNum: 4.8,  lat: 12.788, lng: 44.975, ar: 'المعلا' },
  'Dar Saad':      { count: 15, inv: '$4.6M',  invNum: 4.6,  lat: 12.878, lng: 45.080, ar: 'دار سعد' },
  'Tawahi':        { count: 12, inv: '$3.6M',  invNum: 3.6,  lat: 12.772, lng: 44.948, ar: 'التواهي' },
};

// Scale bubble radius: min 18px, max 48px
function getBubbleRadius(
  value: number,
  allValues: number[],
  minR = 18,
  maxR = 48
): number {
  const min = Math.min(...allValues);
  const max = Math.max(...allValues);
  if (max === min) return (minR + maxR) / 2;
  return minR + ((value - min) / (max - min)) * (maxR - minR);
}

export default function DistrictMap({
  hoveredDistrict, onHover, metric, locale
}: DistrictMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const circleLayersRef = useRef<Record<string, any>>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const labelLayersRef = useRef<Record<string, any>>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const geoLayerRef = useRef<any>(null);
  const isAr = locale === 'ar';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function drawBubbles(L: any, map: any, currentMetric: string) {
    const entries = Object.entries(DISTRICT_DATA);

    // Get values for scaling
    const values = entries.map(([, d]) =>
      currentMetric === 'investment' ? d.invNum : d.count
    );

    entries.forEach(([name, d]) => {
      const value = currentMetric === 'investment' ? d.invNum : d.count;
      const radius = getBubbleRadius(value, values);
      const label = currentMetric === 'investment' ? d.inv : String(d.count);
      const distName = isAr ? d.ar : name;

      // Bubble colour by project count: --blue-700 (30+), --blue-300 (25–29), --amber-500 (20–24), --blue-100 (under 20)
      const bubbleColor =
        d.count >= 30 ? 'var(--blue-700)' :
        d.count >= 25 ? 'var(--blue-300)' :
        d.count >= 20 ? 'var(--amber-500)' :
        'var(--blue-100)';

      // White labels only on solid --blue-700; dark text on the lighter fills (WCAG AA).
      const textColor = d.count >= 30 ? 'var(--surface)' : 'var(--text)';

      // Create circle marker
      const circle = L.circleMarker([d.lat, d.lng], {
        radius,
        fillColor: cssVar(bubbleColor),
        fillOpacity: 1,
        color: cssVar('var(--blue-700)'),
        weight: 1.5,
      });

      // Tooltip
      circle.bindTooltip(`
        <div style="font-family: ${isAr ? 'var(--font-ar)' : 'var(--font-en)'}; min-width: 150px; padding: 2px;">
          <strong style="
            font-size: 14px; color: var(--text);
            font-family: inherit;
            display: block; margin-bottom: 4px;
          ">${distName}</strong>
          <div style="font-size: 12px; color: var(--text-muted); display: flex; gap: 10px;">
            <span>${d.count} projects</span>
            <span>·</span>
            <span>${d.inv}</span>
          </div>
        </div>
      `, {
        permanent: false,
        sticky: false,
        direction: 'top',
        offset: [0, -radius],
        className: 'awsp-tooltip',
      });

      // Label on bubble
      const labelMarker = L.marker([d.lat, d.lng], {
        icon: L.divIcon({
          className: '',
          html: `
            <div style="
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              width: ${radius * 2}px;
              height: ${radius * 2}px;
              transform: translate(-50%, -50%);
              pointer-events: none;
            ">
              <span style="
                font-family: var(--font-en);
                font-size: ${radius > 30 ? 14 : 11}px;
                font-weight: 600;
                color: ${textColor};
                line-height: 1;
              ">${label}</span>
            </div>
          `,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        }),
        interactive: false,
        zIndexOffset: 1000,
      });

      circle.on('mouseover', () => onHover(name));
      circle.on('mouseout', () => onHover(null));

      circle.addTo(map);
      labelMarker.addTo(map);

      // Circles and labels tracked separately to avoid setStyle crashes
      circleLayersRef.current[name] = circle;
      labelLayersRef.current[name] = labelMarker;
    });
  }

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    import('leaflet').then(L => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;

      const map = L.map(mapRef.current!, {
        center: [12.815, 45.020],
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
        minZoom: 11,
        maxZoom: 16,
      });

      mapInstanceRef.current = map;

      // CartoDB light tiles — clean base
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '© OpenStreetMap contributors © CARTO',
          subdomains: 'abcd',
          maxZoom: 16,
        }
      ).addTo(map);

      // Load GeoJSON — thin outline only, NO fill
      fetch('/data/aden-districts.geojson')
        .then(r => r.json())
        .then(geojson => {
          geoLayerRef.current = L.geoJSON(geojson, {
            style: () => ({
              fillColor: 'transparent',
              fillOpacity: 0,
              color: cssVar('var(--blue-600)'),
              weight: 1.5,
              opacity: 0.5,
              dashArray: '4 3',
            }),
            onEachFeature: (feature, layer) => {
              const name = feature.properties?.name || '';
              layer.on('mouseover', () => onHover(name));
              layer.on('mouseout', () => onHover(null));
            },
          }).addTo(map);

          // After GeoJSON loads, draw bubbles
          drawBubbles(L, map, metric);
        });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redraw bubbles when metric changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    import('leaflet').then(L => {
      // Safely remove all circle layers
      Object.values(circleLayersRef.current).forEach(c => {
        try { c.remove(); } catch {}
      });
      // Safely remove all label layers
      Object.values(labelLayersRef.current).forEach(l => {
        try { l.remove(); } catch {}
      });
      circleLayersRef.current = {};
      labelLayersRef.current = {};
      drawBubbles(L, mapInstanceRef.current, metric);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metric]);

  // Highlight hovered circle
  useEffect(() => {
    Object.entries(circleLayersRef.current).forEach(([name, circle]) => {
      // Skip label markers — they don't have setStyle
      if (typeof circle.setStyle !== 'function') return;
      const isHovered = hoveredDistrict === name;
      circle.setStyle({
        fillOpacity: 1,
        weight: isHovered ? 3 : 1.5,
        color: cssVar(isHovered ? 'var(--text)' : 'var(--blue-700)'),
      });
      if (isHovered && typeof circle.bringToFront === 'function') {
        circle.bringToFront();
      }
    });
  }, [hoveredDistrict]);

  return (
    <>
      <div
        ref={mapRef}
        style={{
          height: '380px', width: '100%', borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid var(--line)',
        }}
      />
      <style>{`
        .awsp-tooltip {
          background: white !important;
          border: 1px solid var(--line) !important;
          border-radius: 8px !important;
          padding: 10px 14px !important;
          box-shadow: 0 4px 16px color-mix(in srgb, var(--text) 12%, transparent) !important;
          font-size: 13px !important;
        }
        .awsp-tooltip::before { display: none !important; }
        .leaflet-tooltip-top::before { display: none !important; }
        .leaflet-control-attribution {
          font-size: 9px !important;
          background: rgba(255,255,255,0.8) !important;
        }
        .leaflet-control-zoom a {
          color: var(--text) !important;
          border-color: var(--line) !important;
        }
      `}</style>
    </>
  );
}
