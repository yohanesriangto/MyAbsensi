import {
  MapPin,
  RefreshCw,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
} from "lucide-react";

import LocationMap from "./LocationMap";

import type { GeoLocation } from "../../types/attendance.types";

interface LocationPreviewProps {
  location: GeoLocation | null;
  isLoading: boolean;
  error: string | null;
  onGetLocation: () => void;
  disabled?: boolean;
}

export default function LocationPreview({
  location,
  isLoading,
  error,
  onGetLocation,
  disabled = false,
}: LocationPreviewProps) {
  return (
    <section className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-2.5">
        <MapPin size={21} className="text-primary" />

        <h2 className="text-base font-semibold">Lokasi Absensi</h2>
      </div>

      <p className="mt-2 text-sm text-text-secondary">
        Lokasi perangkat Anda dideteksi secara otomatis.
      </p>

      <div className="mt-5 min-h-60 overflow-hidden rounded-xl border border-border bg-background">
        {location ? (
          <LocationMap
            latitude={location.latitude}
            longitude={location.longitude}
            accuracy={location.accuracy}
          />
        ) : (
          <div className="flex min-h-60 flex-col items-center justify-center gap-3 p-5 text-center">
            {error ? (
              <>
                <MapPin
                  size={40}
                  strokeWidth={1.5}
                  className="text-text-muted"
                />

                <p className="text-sm text-text-secondary">
                  Lokasi tidak tersedia
                </p>
              </>
            ) : (
              <>
                <LoaderCircle size={36} className="animate-spin text-primary" />

                <p className="text-sm font-medium text-text-primary">
                  Mendeteksi lokasi...
                </p>

                <p className="text-xs text-text-secondary">
                  Izinkan akses lokasi pada browser.
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {location && (
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-success">
            <CircleCheck size={17} />
            Lokasi berhasil terdeteksi
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="min-w-0 rounded-lg bg-background p-3">
              <p className="text-xs text-text-secondary">Latitude</p>

              <p className="mt-1 break-all text-sm font-medium tabular-nums">
                {location.latitude.toFixed(6)}
              </p>
            </div>

            <div className="min-w-0 rounded-lg bg-background p-3">
              <p className="text-xs text-text-secondary">Longitude</p>

              <p className="mt-1 break-all text-sm font-medium tabular-nums">
                {location.longitude.toFixed(6)}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-text-secondary">Akurasi lokasi</span>

            <span className="font-medium">
              ±{Math.round(location.accuracy)} meter
            </span>
          </div>

          {location.accuracy > 100 && (
            <div className="rounded-lg bg-warning-light p-3">
              <p className="text-xs text-warning">
                Akurasi lokasi cukup rendah.
              </p>

              <button
                type="button"
                onClick={onGetLocation}
                disabled={disabled || isLoading}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-warning disabled:opacity-50"
              >
                <RefreshCw size={14} />
                Perbarui Lokasi
              </button>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="mt-4 space-y-3">
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg bg-danger-light p-3 text-sm text-danger"
          >
            <CircleAlert size={18} className="mt-0.5 shrink-0" />

            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={onGetLocation}
            disabled={disabled || isLoading}
            className="btn-secondary w-full"
          >
            <RefreshCw size={18} />
            Coba Lagi
          </button>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-text-secondary">
        Lokasi hanya digunakan untuk keperluan absensi dan disimpan setelah Anda
        mengirim absensi.
      </p>
    </section>
  );
}
