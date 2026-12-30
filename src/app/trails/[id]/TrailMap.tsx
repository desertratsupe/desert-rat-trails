
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Map,
  NavigationControl,
  Marker,
  Popup,
  LngLatBounds,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Coordinate = [number, number];

export default function TrailMap({ routeFile }: { routeFile: string }) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const [points, setPoints] = useState<Coordinate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRoute() {
      try {
        const response = await fetch(routeFile);

        if (!response.ok) {
          throw new Error("The route file could not be loaded.");
        }

        const gpxText = await response.text();
        const parser = new DOMParser();
        const document = parser.parseFromString(
          gpxText,
          "application/xml"
        );

        if (document.querySelector("parsererror")) {
          throw new Error("The GPX file could not be read.");
        }

        const trackPoints = Array.from(
          document.querySelectorAll("trkpt")
        );

        const routePoints = Array.from(
          document.querySelectorAll("rtept")
        );

        const selectedPoints =
          trackPoints.length > 0 ? trackPoints : routePoints;

        const coordinates: Coordinate[] = selectedPoints
          .map((point) => [
            Number(point.getAttribute("lon")),
            Number(point.getAttribute("lat")),
          ] as Coordinate)
          .filter(
            ([longitude, latitude]) =>
              Number.isFinite(longitude) &&
              Number.isFinite(latitude)
          );

        if (coordinates.length < 2) {
          throw new Error("The GPX file does not contain enough route points.");
        }

        setPoints(coordinates);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load the trail route."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRoute();
  }, [routeFile]);

  useEffect(() => {
    if (!mapContainer.current || points.length < 2) return;

    const map = new Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: points[0],
      zoom: 13,
      attributionControl: true,
    });

    map.addControl(new NavigationControl(), "top-right");

    map.on("load", () => {
      map.addSource("trail-route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: points,
          },
        },
      });

      map.addLayer({
        id: "trail-route-line",
        type: "line",
        source: "trail-route",
        layout: {
          "line-join": "round",
          "line-cap": "round",
        },
        paint: {
          "line-color": "#b45c35",
          "line-width": 5,
        },
      });

      const bounds = new LngLatBounds();

      points.forEach((point) => bounds.extend(point));

      map.fitBounds(bounds, {
        padding: 45,
        maxZoom: 15,
      });

      new Marker({ color: "#292b25" })
        .setLngLat(points[0])
        .setPopup(new Popup().setText("Trail start"))
        .addTo(map);

      new Marker({ color: "#b45c35" })
        .setLngLat(points[points.length - 1])
        .setPopup(new Popup().setText("Trail finish"))
        .addTo(map);
    });

    return () => {
      map.remove();
    };
  }, [points]);

  if (loading) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl bg-[#e9e1d4] text-[#625e54]">
        Loading trail map...
      </div>
    );
  }

  if (error || points.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl bg-[#e9e1d4] p-6 text-center text-[#625e54]">
        {error || "Trail route unavailable."}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl shadow-lg">
      <div
        ref={mapContainer}
        className="h-[420px] w-full"
      />
    </div>
  );
}
