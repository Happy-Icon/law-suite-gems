import type { StyleSpecification } from "maplibre-gl";
import { firmEmailConfiguration } from "@/lib/email-config";

export interface OfficeLocation {
  id: string;
  city: string;
  title: string;
  address: string;
  address2: string;
  phone: string;
  email: string;
  hours: string;
  coordinates: {
    lng: number;
    lat: number;
  };
  zoom: number;
}

export const OFFICE_LOCATIONS: readonly OfficeLocation[] = [
  {
    id: "diani-beach",
    city: "Diani Beach",
    title: "C & E Law LLP Advocates — Diani Beach Chambers",
    address: "5597-80401",
    address2: "Diani Beach, Kenya",
    phone: "+254 757 199 141",
    email: firmEmailConfiguration.generalInquiries,
    hours: "Mon – Fri, 8:00 AM – 5:00 PM EAT",
    coordinates: {
      lng: 39.5947,
      lat: -4.2798,
    },
    zoom: 14,
  },
] as const;

export function buildMapLibreOsmStyle(): StyleSpecification {
  return {
    version: 8,
    name: "C & E Law LLP OpenStreetMap",
    sources: {
      osm: {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        maxzoom: 19,
        attribution: "© OpenStreetMap contributors",
      },
    },
    layers: [
      {
        id: "osm-tiles",
        type: "raster",
        source: "osm",
        minzoom: 0,
        maxzoom: 19,
      },
    ],
  };
}

export function buildOpenStreetMapUrl(lat: number, lng: number, zoom = 15): string {
  return `https://www.openstreetmap.org/?mlat=${lat.toFixed(6)}&mlon=${lng.toFixed(6)}#map=${zoom}/${lat.toFixed(6)}/${lng.toFixed(6)}`;
}

export function buildDirectionsUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/directions?to=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
}
