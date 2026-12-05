import { useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Circle,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

interface LocationMapProps {
  latitude: number;
  longitude: number;
  accuracy?: number;
  zoom?: number;
}

function MapUpdater({
  latitude,
  longitude,
  zoom,
}: {
  latitude: number;
  longitude: number;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.setView([latitude, longitude], zoom);

    const frame = requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => cancelAnimationFrame(frame);
  }, [map, latitude, longitude, zoom]);

  return null;
}

export default function LocationMap({
  latitude,
  longitude,
  accuracy,
  zoom = 16,
}: LocationMapProps) {
  const center: [number, number] = [latitude, longitude];

  return (
    <div className="relative isolate h-full min-h-60 w-full overflow-hidden rounded-xl">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full min-h-60 w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater latitude={latitude} longitude={longitude} zoom={zoom} />

        {accuracy !== undefined && accuracy > 0 && (
          <Circle
            center={center}
            radius={accuracy}
            pathOptions={{
              color: "#2563eb",
              fillColor: "#2563eb",
              fillOpacity: 0.12,
              weight: 1,
            }}
          />
        )}

        <CircleMarker
          center={center}
          radius={9}
          pathOptions={{
            color: "#ffffff",
            weight: 3,
            fillColor: "#2563eb",
            fillOpacity: 1,
          }}
        >
          <Popup>Lokasi absensi</Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  );
}
