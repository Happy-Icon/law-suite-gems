import { useEffect, useRef, useState } from "react";
import {
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  Popup,
  ScaleControl,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass, ExternalLink, MapPin, Navigation } from "lucide-react";
import {
  buildDirectionsUrl,
  buildMapLibreOsmStyle,
  buildOpenStreetMapUrl,
  type OfficeLocation,
} from "@/lib/office-locations";

function buildPopupContent(office: OfficeLocation, directionsUrl: string): HTMLElement {
  const container = document.createElement("div");
  container.style.fontFamily = "Inter, system-ui, sans-serif";
  container.style.padding = "4px 2px";
  container.style.minWidth = "210px";
  container.style.color = "#0f172a";

  const heading = document.createElement("p");
  heading.textContent = office.title;
  heading.style.fontWeight = "700";
  heading.style.fontSize = "13px";
  heading.style.margin = "0 0 4px";
  heading.style.color = "#0f1b2d";
  container.appendChild(heading);

  const addr = document.createElement("p");
  addr.textContent = `${office.address}, ${office.address2}`;
  addr.style.fontSize = "12px";
  addr.style.margin = "0 0 4px";
  addr.style.color = "#475569";
  container.appendChild(addr);

  const hours = document.createElement("p");
  hours.textContent = office.hours;
  hours.style.fontSize = "11px";
  hours.style.margin = "0 0 8px";
  hours.style.color = "#64748b";
  container.appendChild(hours);

  const actions = document.createElement("div");
  actions.style.display = "flex";
  actions.style.gap = "10px";
  actions.style.fontSize = "12px";
  actions.style.fontWeight = "600";

  const phoneLink = document.createElement("a");
  phoneLink.href = `tel:${office.phone.replace(/\s+/g, "")}`;
  phoneLink.textContent = "Call Office";
  phoneLink.style.color = "#0f1b2d";
  actions.appendChild(phoneLink);

  const dirLink = document.createElement("a");
  dirLink.href = directionsUrl;
  dirLink.target = "_blank";
  dirLink.rel = "noopener noreferrer";
  dirLink.textContent = "Directions →";
  dirLink.style.color = "#a1792c";
  actions.appendChild(dirLink);

  container.appendChild(actions);
  return container;
}

function buildMarkerPin(label: string): HTMLElement {
  const wrapper = document.createElement("button");
  wrapper.type = "button";
  wrapper.setAttribute("aria-label", label);
  wrapper.style.width = "38px";
  wrapper.style.height = "38px";
  wrapper.style.borderRadius = "9999px";
  wrapper.style.backgroundColor = "#0f1b2d";
  wrapper.style.border = "3px solid #c8a45c";
  wrapper.style.boxShadow = "0 6px 18px rgba(15, 27, 45, 0.35)";
  wrapper.style.display = "flex";
  wrapper.style.alignItems = "center";
  wrapper.style.justifyContent = "center";
  wrapper.style.cursor = "pointer";

  const dot = document.createElement("span");
  dot.style.width = "12px";
  dot.style.height = "12px";
  dot.style.borderRadius = "9999px";
  dot.style.backgroundColor = "#c8a45c";
  wrapper.appendChild(dot);

  return wrapper;
}

export function OfficeLocationMap({ office }: { office: OfficeLocation }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [mapFailed, setMapFailed] = useState(false);

  const osmUrl = buildOpenStreetMapUrl(office.coordinates.lat, office.coordinates.lng, 15);
  const directionsUrl = buildDirectionsUrl(office.coordinates.lat, office.coordinates.lng);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let map: MapLibreMap | null = null;
    try {
      map = new MapLibreMap({
        container: el,
        style: buildMapLibreOsmStyle(),
        center: [office.coordinates.lng, office.coordinates.lat],
        zoom: office.zoom,
        attributionControl: {},
        scrollZoom: false,
      });

      map.addControl(new NavigationControl({ showCompass: true }), "top-right");
      map.addControl(new ScaleControl({ maxWidth: 100, unit: "metric" }), "bottom-left");

      const popup = new Popup({ offset: 24, maxWidth: "280px" }).setDOMContent(
        buildPopupContent(office, directionsUrl),
      );

      new Marker({ element: buildMarkerPin(office.title), anchor: "center" })
        .setLngLat([office.coordinates.lng, office.coordinates.lat])
        .setPopup(popup)
        .addTo(map);

      mapRef.current = map;
      setMapFailed(false);
    } catch {
      setMapFailed(true);
    }

    return () => {
      map?.remove();
      mapRef.current = null;
    };
  }, [office, directionsUrl]);

  function handleRecenter() {
    mapRef.current?.flyTo({
      center: [office.coordinates.lng, office.coordinates.lat],
      zoom: office.zoom,
      essential: true,
    });
  }

  return (
    <div className="mt-12 max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-sm border border-border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-3.5 text-sm">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-gold shrink-0" />
            <div>
              <p className="font-semibold leading-tight">{office.title}</p>
              <p className="text-xs text-muted-foreground">
                {office.address}, {office.address2} · {office.hours}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!mapFailed && (
              <button
                type="button"
                onClick={handleRecenter}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-medium hover:border-gold/60 transition-colors"
              >
                <Compass className="h-3.5 w-3.5 text-gold" />
                Recenter
              </button>
            )}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-medium hover:border-gold/60 transition-colors"
            >
              <Navigation className="h-3.5 w-3.5 text-gold" />
              Get Directions
            </a>
            <a
              href={osmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm gold-gradient px-3 py-1.5 text-xs font-semibold text-navy hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open in OpenStreetMap
            </a>
          </div>
        </div>

        {mapFailed ? (
          <div className="flex aspect-[21/9] flex-col items-center justify-center gap-3 bg-muted p-6 text-center">
            <MapPin className="h-9 w-9 text-gold" />
            <div>
              <p className="font-semibold">{office.title}</p>
              <p className="text-sm text-muted-foreground">
                {office.address}, {office.address2}
              </p>
            </div>
            <a
              href={osmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-card px-4 py-2 text-xs font-semibold hover:border-gold/60 transition-colors"
            >
              View on OpenStreetMap <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div
            ref={containerRef}
            aria-label={`Interactive map showing ${office.title}`}
            className="h-[360px] w-full sm:h-[420px]"
          />
        )}
      </div>
    </div>
  );
}
