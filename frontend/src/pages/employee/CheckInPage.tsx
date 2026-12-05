import { useCallback, useEffect, useRef, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  Clock3,
  ClipboardCheck,
  CircleCheck,
  CircleAlert,
  ArrowLeft,
  Info,
  LoaderCircle,
} from "lucide-react";

import PhotoCapture from "../../components/forms/PhotoCapture";

import LocationPreview from "../../components/maps/LocationPreview";

import ConfirmDialog from "../../components/common/ConfirmDialog";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import ErrorState from "../../components/common/ErrorState";

import { useClock } from "../../hooks/useClock";
import { useGeolocation } from "../../hooks/useGeolocation";

import { attendanceService } from "../../services/attendance.service";

import { ROUTES } from "../../constants/routes";

import {
  formatFullDate,
  formatTime,
  formatTimeWib,
  getJakartaDate,
} from "../../utils/date.utils";

import { getErrorStatus } from "../../utils/error.utils";

import { validatePhoto } from "../../utils/file.utils";

import type { TodayAttendanceResponse } from "../../types/attendance.types";

export default function CheckInPage() {
  const navigate = useNavigate();
  const now = useClock();

  const [photo, setPhoto] = useState<File | null>(null);

  const [todayAttendance, setTodayAttendance] =
    useState<TodayAttendanceResponse | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [loadError, setLoadError] = useState<string | null>(null);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const [consent, setConsent] = useState(false);

  const requestId = useRef(0);
  const submittingRef = useRef(false);

  const {
    location,
    isLoading: isLocationLoading,
    error: locationError,
    getLocation,
    clearLocation,
  } = useGeolocation();

  const fetchTodayAttendance = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setLoadError(null);

    try {
      const response = await attendanceService.getTodayAttendance();

      if (currentRequest !== requestId.current) {
        return;
      }

      setTodayAttendance(response);
    } catch {
      if (currentRequest !== requestId.current) {
        return;
      }

      setLoadError("Gagal memeriksa status absensi. Silakan coba lagi.");
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchTodayAttendance();

    return () => {
      requestId.current += 1;
    };
  }, [fetchTodayAttendance]);

  const isCurrentDate = todayAttendance?.attendanceDate === getJakartaDate(now);

  const shouldGetLocation =
    !isLoading &&
    !loadError &&
    !!todayAttendance &&
    !todayAttendance.hasCheckedIn &&
    isCurrentDate;

  useEffect(() => {
    if (shouldGetLocation) {
      getLocation();
    } else {
      clearLocation();
    }
  }, [shouldGetLocation, getLocation, clearLocation]);

  const canSubmit =
    !!photo &&
    !!location &&
    consent &&
    !isSubmitting &&
    !isLocationLoading &&
    isCurrentDate &&
    !todayAttendance?.hasCheckedIn;

  const handlePhotoChange = (file: File | null) => {
    setPhoto(file);
    setSubmitError(null);
    setConsent(false);
  };

  const handleGetLocation = () => {
    setSubmitError(null);
    setConsent(false);
    getLocation();
  };

  const handleOpenConfirmation = () => {
    if (!canSubmit) return;

    setSubmitError(null);
    setConfirmOpen(true);
  };

  const handleSubmit = async () => {
    if (!photo || !location || !canSubmit || submittingRef.current) {
      return;
    }

    const photoError = validatePhoto(photo);

    if (photoError) {
      setSubmitError(photoError);
      setConfirmOpen(false);
      return;
    }

    submittingRef.current = true;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await attendanceService.createAttendance({
        photo,
        latitude: location.latitude,
        longitude: location.longitude,
        locationAccuracy: location.accuracy,
      });

      setConfirmOpen(false);
      setPhoto(null);
      clearLocation();
      setConsent(false);

      navigate(ROUTES.EMPLOYEE.DASHBOARD, {
        replace: true,
        state: {
          attendanceSuccess: true,
        },
      });
    } catch (error) {
      const status = getErrorStatus(error);

      setConfirmOpen(false);

      if (status === 409) {
        setSubmitError("Anda sudah melakukan absensi hari ini.");

        await fetchTodayAttendance();
      } else if (status === 413) {
        setSubmitError("Ukuran foto terlalu besar. Maksimal 5 MB.");
      } else if (status === 400) {
        setSubmitError(
          "Data absensi tidak valid. Periksa kembali foto dan lokasi.",
        );
      } else if (status === 403) {
        setSubmitError(
          "Akun Anda tidak memiliki akses untuk melakukan absensi.",
        );
      } else {
        setSubmitError(
          "Absensi belum dapat dikonfirmasi. Periksa status absensi sebelum mencoba lagi.",
        );

        await fetchTodayAttendance();
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <LoadingSpinner message="Memeriksa status absensi..." centered />
      </div>
    );
  }

  if (loadError || !todayAttendance) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <ErrorState
          description={loadError || "Status absensi tidak tersedia."}
          onRetry={() => void fetchTodayAttendance()}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to={ROUTES.EMPLOYEE.DASHBOARD}
          className="mb-4 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary"
        >
          <ArrowLeft size={17} />
          Kembali ke Beranda
        </Link>

        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Absen Sekarang
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Lengkapi foto dan lokasi untuk mencatat kehadiran Anda.
        </p>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
            <CalendarDays size={22} />
          </div>

          <div>
            <p className="text-xs text-text-secondary">Tanggal Absensi</p>

            <p className="mt-1 text-sm font-semibold">{formatFullDate(now)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
            <Clock3 size={22} />
          </div>

          <div>
            <p className="text-xs text-text-secondary">Waktu Saat Ini</p>

            <p className="mt-1 font-heading text-xl font-bold text-primary tabular-nums">
              {formatTime(now, true)} WIB
            </p>
          </div>
        </div>
      </section>

      {!isCurrentDate ? (
        <section className="rounded-xl border border-border bg-surface p-6">
          <p className="text-sm text-text-secondary">
            Tanggal telah berubah. Perbarui status absensi sebelum melanjutkan.
          </p>

          <button
            type="button"
            onClick={() => void fetchTodayAttendance()}
            className="btn-primary mt-4"
          >
            Perbarui Status
          </button>
        </section>
      ) : todayAttendance.hasCheckedIn ? (
        <section className="rounded-xl border border-border bg-surface p-8 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-light text-success">
            <CircleCheck size={32} />
          </div>

          <h2 className="mt-5 font-heading text-xl font-bold">
            Anda Sudah Absen
          </h2>

          <p className="mt-2 text-sm text-text-secondary">
            Kehadiran Anda hari ini telah tercatat.
          </p>

          <div className="mx-auto mt-5 max-w-sm rounded-xl bg-background p-5">
            <p className="text-sm text-text-secondary">Jam Masuk</p>

            <p className="mt-2 font-heading text-3xl font-bold text-success">
              {formatTimeWib(todayAttendance.data?.checkIn)}
            </p>
          </div>

          <Link to={ROUTES.EMPLOYEE.DASHBOARD} className="btn-primary mt-6">
            Kembali ke Beranda
          </Link>
        </section>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <PhotoCapture
              value={photo}
              onChange={handlePhotoChange}
              disabled={isSubmitting}
            />

            <LocationPreview
              location={location}
              isLoading={isLocationLoading}
              error={locationError}
              onGetLocation={handleGetLocation}
              disabled={isSubmitting}
            />
          </div>

          <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
            <div className="flex items-start gap-3 rounded-lg bg-primary-light p-4 text-sm text-primary">
              <Info size={19} className="mt-0.5 shrink-0" />

              <p>
                Pastikan foto dan lokasi sudah sesuai. Absensi hanya dapat
                dilakukan satu kali setiap hari.
              </p>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                disabled={isSubmitting}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />

              <span className="text-sm leading-relaxed text-text-secondary">
                Saya telah memeriksa foto dan lokasi serta menyetujui
                penyimpanannya sebagai bukti absensi.
              </span>
            </label>

            {submitError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-lg bg-danger-light p-3 text-sm text-danger"
              >
                <CircleAlert size={18} className="shrink-0" />

                <span>{submitError}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate(ROUTES.EMPLOYEE.DASHBOARD)}
                disabled={isSubmitting}
                className="btn-secondary"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleOpenConfirmation}
                disabled={!canSubmit}
                className="btn-primary disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <ClipboardCheck size={18} />
                )}

                {isSubmitting ? "Mengirim Absensi..." : "Kirim Absensi"}
              </button>
            </div>
          </section>
        </>
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => {
          if (!isSubmitting) {
            setConfirmOpen(false);
          }
        }}
        onConfirm={() => void handleSubmit()}
        title="Konfirmasi Absensi"
        description="Pastikan foto dan lokasi sudah benar. Apakah Anda yakin ingin mengirim absensi sekarang?"
        confirmText="Ya, Kirim Absensi"
        cancelText="Batal"
        variant="info"
        isLoading={isSubmitting}
      />
    </div>
  );
}
