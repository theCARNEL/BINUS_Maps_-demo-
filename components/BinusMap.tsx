"use client";
import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  BINUS_LOCATIONS,
  INITIAL_CENTER,
  INITIAL_ZOOM,
} from "../lib/campusData";

// Definisikan tipe props agar bisa menerima koordinat dari page.tsx
interface MapProps {
  targetPosition: number[] | null;
}

const Map = ({ targetPosition }: MapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapContainer.current && !mapRef.current) {
      mapRef.current = L.map(mapContainer.current).setView(
        INITIAL_CENTER as L.LatLngExpression,
        INITIAL_ZOOM,
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(mapRef.current);

      const customIcon = L.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        shadowSize: [41, 41],
      });

      BINUS_LOCATIONS.forEach((campus) => {
        if (mapRef.current) {
          L.marker(campus.position as L.LatLngExpression, { icon: customIcon })
            .addTo(mapRef.current)
            .bindPopup(`<b>${campus.name}</b><br/>${campus.address}`);
        }
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // FUNGSI UTAMA: Menggerakkan peta saat targetPosition berubah
  useEffect(() => {
    if (mapRef.current && targetPosition) {
      mapRef.current.flyTo(targetPosition as L.LatLngExpression, 17, {
        duration: 1.5, // Durasi animasi dalam detik
      });
    }
  }, [targetPosition]);

  return <div style={{ width: "100%", height: "100%" }} ref={mapContainer} />;
};

export default Map;
