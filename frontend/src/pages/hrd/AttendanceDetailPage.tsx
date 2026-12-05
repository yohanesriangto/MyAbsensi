import { useCallback, useEffect, useRef, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  UserRound,
  CalendarCheck,
  CalendarDays,
  Clock,
  Camera,
  MapPin,
  RefreshCw,
  CircleCheck,
  Info,
} from "lucide-react";

import AttendancePhoto from "../../components/common/AttendancePhoto";

import LocationMap from "../../components/maps/LocationMap";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import ErrorState from "../../components/common/ErrorState";

import { attendanceService } from "../../services/attendance.service";

import { ROUTES } from "../../constants/routes";

import { formatFullDate, formatTimeWib } from "../../utils/date.utils";

import { getErrorMessage, getErrorStatus } from "../../utils/error.utils";

import type { AttendanceWithEmployee } from "../../types/attendance.types";

interface InformationItemProps {
  label: string;
  value: string | number;
}

function InformationItem({ label, value }: InformationItemProps) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-text-secondary">{label}</p>

      <p className="mt-1.5 wrap-break-word text-sm font-medium">{value}</p>
    </div>
  );
}

export default function AttendanceDetailPage() {
  const { id } = useParams<{ id: string }>();

  const attendanceId = Number(id);

  const isValidId =
    /^\d+$/.test(id ?? "") &&
    Number.isSafeInteger(attendanceId) &&
    attendanceId > 0;

  const [attendance, setAttendance] = useState<AttendanceWithEmployee | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const fetchAttendance = useCallback(async () => {
    const currentRequest = ++requestId.current;

    if (!isValidId) {
      setAttendance(null);
      setError("ID absensi tidak valid.");
      setIsLoading(false);

      return;
    }

    setIsLoading(true);
    setError(null);
    setAttendance(null);

    try {
      const response = await attendanceService.getAttendanceById(attendanceId);

      if (currentRequest !== requestId.current) {
        return;
      }

      setAttendance(response.data);
    } catch (error) {
      if (currentRequest !== requestId.current) {
        return;
      }

      const status = getErrorStatus(error);

      if (status === 404) {
        setError("Data absensi tidak ditemukan.");
      } else if (status === 403) {
        setError("Kamu tidak memiliki akses untuk melihat absensi ini.");
      } else {
        setError(getErrorMessage(error, "Gagal memuat detail absensi."));
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, [attendanceId, isValidId]);

  useEffect(() => {
    void fetchAttendance();

    return () => {
      requestId.current += 1;
    };
  }, [fetchAttendance]);

  const employee = attendance?.employee;

  const initials = employee
    ? employee.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase()
    : "";

  const hasValidLocation =
    attendance !== null &&
    Number.isFinite(attendance.latitude) &&
    Number.isFinite(attendance.longitude) &&
    attendance.latitude >= -90 &&
    attendance.latitude <= 90 &&
    attendance.longitude >= -180 &&
    attendance.longitude <= 180;

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link
            to={ROUTES.HRD.ATTENDANCES}
            aria-label="Kembali ke daftar absensi"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:bg-background"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Detail Absensi
            </h1>

            <p className="mt-2 text-sm text-text-secondary">
              Informasi lengkap absensi karyawan.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void fetchAttendance()}
          disabled={isLoading || !isValidId}
          className="btn-secondary"
        >
          <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />
          Perbarui
        </button>
      </div>

      {isLoading ? (
        <div className="flex min-h-100 items-center justify-center rounded-xl border border-border bg-surface">
          <LoadingSpinner centered message="Memuat detail absensi..." />
        </div>
      ) : error ||
        !attendance ||
        !employee ||
        attendance.id !== attendanceId ? (
        <div className="rounded-xl border border-border bg-surface p-6">
          <ErrorState
            description={error || "Data absensi tidak tersedia."}
            onRetry={isValidId ? () => void fetchAttendance() : undefined}
          />
        </div>
      ) : (
        <>
          <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <UserRound size={21} className="text-primary" />

              <h2 className="text-base font-semibold">Informasi Karyawan</h2>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-light font-heading text-xl font-bold text-primary">
                {initials}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="wrap-break-word text-lg font-semibold">
                  {employee.fullName}
                </h3>

                <p className="mt-1 wrap-break-word text-sm text-text-secondary">
                  {employee.employeeId}
                  {" · "}
                  {employee.position}
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                  employee.isActive
                    ? "bg-success-light text-success"
                    : "bg-danger-light text-danger"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    employee.isActive ? "bg-success" : "bg-danger"
                  }`}
                />

                {employee.isActive ? "Akun Aktif" : "Akun Nonaktif"}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
              <InformationItem
                label="Nomor Induk Karyawan"
                value={employee.employeeId}
              />

              <InformationItem label="Email" value={employee.email} />

              <InformationItem label="Departemen" value={employee.department} />

              <InformationItem label="Jabatan" value={employee.position} />
            </div>
          </section>

          <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <CalendarCheck size={21} className="text-primary" />

                <h2 className="text-base font-semibold">Informasi Absensi</h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-light px-3 py-1.5 text-xs font-medium text-success">
                <CircleCheck size={14} />
                Hadir
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-5">
                <div className="flex items-center gap-2 text-text-secondary">
                  <CalendarDays size={18} className="text-primary" />

                  <span className="text-sm">Tanggal Absensi</span>
                </div>

                <p className="mt-3 font-heading text-lg font-semibold">
                  {formatFullDate(attendance.attendanceDate)}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-background p-5">
                <div className="flex items-center gap-2 text-text-secondary">
                  <Clock size={18} className="text-primary" />

                  <span className="text-sm">Jam Masuk</span>
                </div>

                <p className="mt-3 font-heading text-2xl font-bold">
                  {formatTimeWib(attendance.checkIn)}
                </p>
              </div>
            </div>
          </section>

          <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-2">
            <section className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <Camera size={21} className="text-primary" />

                <h2 className="text-base font-semibold">Bukti Foto</h2>
              </div>

              <div className="relative mt-5 h-70 w-full min-w-0 overflow-hidden rounded-xl sm:h-80">
                <AttendancePhoto
                  key={attendance.id}
                  attendanceId={attendance.id}
                  className="h-full! w-full"
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                Foto yang diambil oleh karyawan ketika melakukan absensi.
              </p>
            </section>

            <section className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <MapPin size={21} className="text-primary" />

                <h2 className="text-base font-semibold">Lokasi Absensi</h2>
              </div>

              {hasValidLocation ? (
                <>
                  <div className="relative isolate mt-5 h-70 w-full min-w-0 overflow-hidden rounded-xl border border-border sm:h-80">
                    <LocationMap
                      latitude={attendance.latitude}
                      longitude={attendance.longitude}
                      accuracy={
                        Number.isFinite(attendance.locationAccuracy) &&
                        attendance.locationAccuracy >= 0
                          ? attendance.locationAccuracy
                          : undefined
                      }
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <InformationItem
                      label="Latitude"
                      value={attendance.latitude.toFixed(6)}
                    />

                    <InformationItem
                      label="Longitude"
                      value={attendance.longitude.toFixed(6)}
                    />

                    <InformationItem
                      label="Akurasi Lokasi"
                      value={
                        Number.isFinite(attendance.locationAccuracy) &&
                        attendance.locationAccuracy >= 0
                          ? `± ${Math.round(attendance.locationAccuracy)} meter`
                          : "Tidak tersedia"
                      }
                    />
                  </div>

                  <div className="mt-5 flex items-start gap-2 rounded-lg bg-info-light p-3 text-xs leading-relaxed text-info">
                    <Info size={16} className="mt-0.5 shrink-0" />

                    <p>
                      Lokasi diperoleh dari perangkat karyawan saat melakukan
                      absensi. Tingkat akurasi bergantung pada perangkat dan
                      kondisi jaringan.
                    </p>
                  </div>
                </>
              ) : (
                <div className="mt-5 flex h-70 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-background p-4 text-center sm:h-80">
                  <MapPin size={32} className="text-text-muted" />

                  <p className="text-sm text-text-secondary">
                    Informasi lokasi tidak tersedia.
                  </p>
                </div>
              )}
            </section>
          </div>

          <div className="flex justify-end">
            <Link to={ROUTES.HRD.ATTENDANCES} className="btn-secondary">
              <ArrowLeft size={17} />
              Kembali ke Daftar Absensi
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
