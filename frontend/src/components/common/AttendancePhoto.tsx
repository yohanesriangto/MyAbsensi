import { useEffect, useState } from "react";

import { ImageOff, LoaderCircle, RefreshCw } from "lucide-react";

import { attendanceService } from "../../services/attendance.service";

interface AttendancePhotoProps {
  attendanceId: number;
  className?: string;
}

export default function AttendancePhoto({
  attendanceId,
  className = "",
}: AttendancePhotoProps) {
  const [photoUrl, setPhotoUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    let objectUrl: string | null = null;
    let cancelled = false;

    const fetchPhoto = async () => {
      setIsLoading(true);
      setError(null);
      setPhotoUrl("");

      try {
        const blob = await attendanceService.getAttendancePhoto(
          attendanceId,
          controller.signal,
        );

        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);

        setPhotoUrl(objectUrl);
      } catch {
        if (cancelled) return;

        setError("Foto absensi tidak dapat dimuat.");
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void fetchPhoto();

    return () => {
      cancelled = true;

      controller.abort();

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [attendanceId, retryCount]);

  return (
    <div
      className={`relative flex h-60 w-full min-w-0 max-w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background ${className}`}
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-3">
          <LoaderCircle size={30} className="animate-spin text-primary" />

          <p className="text-sm text-text-secondary">Memuat foto...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3 p-5 text-center">
          <ImageOff size={36} className="text-text-muted" />

          <p className="text-sm text-text-secondary">{error}</p>

          <button
            type="button"
            onClick={() => setRetryCount((previous) => previous + 1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <RefreshCw size={15} />
            Coba Lagi
          </button>
        </div>
      ) : photoUrl ? (
        <img
          src={photoUrl}
          alt="Bukti foto absensi"
          className="absolute inset-0 block h-full w-full max-w-full object-contain"
        />
      ) : null}
    </div>
  );
}
