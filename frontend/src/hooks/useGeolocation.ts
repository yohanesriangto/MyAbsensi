import { useCallback, useEffect, useRef, useState } from "react";

import type { GeoLocation } from "../types/attendance.types";

export function useGeolocation() {
  const [location, setLocation] = useState<GeoLocation | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  useEffect(() => {
    return () => {
      requestId.current += 1;
    };
  }, []);

  const getLocation = useCallback(() => {
    const currentRequest = ++requestId.current;

    setError(null);
    setLocation(null);

    if (!navigator.geolocation) {
      setError("Browser tidak mendukung pengambilan lokasi.");

      setIsLoading(false);
      return;
    }

    if (!window.isSecureContext) {
      setError("Pengambilan lokasi memerlukan HTTPS atau localhost.");

      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (currentRequest !== requestId.current) {
          return;
        }

        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        setIsLoading(false);
      },

      (positionError) => {
        if (currentRequest !== requestId.current) {
          return;
        }

        switch (positionError.code) {
          case 1:
            setError(
              "Izin lokasi ditolak. Periksa pengaturan izin lokasi pada browser.",
            );
            break;

          case 2:
            setError(
              "Lokasi tidak tersedia. Pastikan layanan lokasi perangkat aktif.",
            );
            break;

          case 3:
            setError("Pengambilan lokasi terlalu lama. Silakan coba lagi.");
            break;

          default:
            setError("Gagal mendeteksi lokasi.");
        }

        setIsLoading(false);
      },

      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      },
    );
  }, []);

  const clearLocation = useCallback(() => {
    requestId.current += 1;

    setLocation(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return {
    location,
    isLoading,
    error,
    getLocation,
    clearLocation,
  };
}
