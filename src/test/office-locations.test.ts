import { describe, expect, it } from "vitest";
import {
  buildDirectionsUrl,
  buildMapLibreOsmStyle,
  buildOpenStreetMapUrl,
  OFFICE_LOCATIONS,
} from "@/lib/office-locations";

describe("office locations and MapLibre style", () => {
  it("defines valid Diani Beach coordinates and office metadata", () => {
    const office = OFFICE_LOCATIONS[0];
    expect(office).toBeDefined();
    expect(office.city).toBe("Diani Beach");
    expect(office.coordinates.lat).toBeGreaterThan(-5);
    expect(office.coordinates.lat).toBeLessThan(-3);
    expect(office.coordinates.lng).toBeGreaterThan(39);
    expect(office.coordinates.lng).toBeLessThan(40);
    expect(office.zoom).toBeGreaterThanOrEqual(12);
  });

  it("builds a valid MapLibre v8 OpenStreetMap raster style with attribution", () => {
    const style = buildMapLibreOsmStyle();
    expect(style.version).toBe(8);
    expect(style.sources.osm).toMatchObject({
      type: "raster",
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    });
    expect(style.layers).toHaveLength(1);
    expect(style.layers[0]).toMatchObject({ id: "osm-tiles", type: "raster", source: "osm" });
  });

  it("formats OpenStreetMap view and directions links cleanly", () => {
    expect(buildOpenStreetMapUrl(-4.2798, 39.5947, 15)).toBe(
      "https://www.openstreetmap.org/?mlat=-4.279800&mlon=39.594700#map=15/-4.279800/39.594700",
    );
    expect(buildDirectionsUrl(-4.2798, 39.5947)).toBe(
      "https://www.openstreetmap.org/directions?to=-4.279800%2C39.594700",
    );
  });
});
