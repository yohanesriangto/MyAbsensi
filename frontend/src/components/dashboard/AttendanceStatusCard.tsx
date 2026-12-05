import { Link } from "react-router-dom";

import { CalendarCheck, CircleCheck, ClipboardCheck } from "lucide-react";

import { useClock } from "../../hooks/useClock";

import { ROUTES } from "../../constants/routes";

import {
  formatFullDate,
  formatTime,
  formatTimeWib,
  getJakartaDate,
} from "../../utils/date.utils";

interface AttendanceStatusCardProps {
  attendanceDate: string;
  hasCheckedIn: boolean;
  checkIn: string | null;
}

export default function AttendanceStatusCard({
  attendanceDate,
  hasCheckedIn,
  checkIn,
}: AttendanceStatusCardProps) {
  const now = useClock();

  const isCurrentDate = attendanceDate === getJakartaDate(now);

  return (
    <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
            <CalendarCheck size={24} strokeWidth={1.8} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Absensi Hari Ini
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              {formatFullDate(attendanceDate)}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
            !isCurrentDate
              ? "bg-background text-text-secondary"
              : hasCheckedIn
                ? "bg-success-light text-success"
                : "bg-warning-light text-warning"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />

          {!isCurrentDate
            ? "Data perlu diperbarui"
            : hasCheckedIn
              ? "Sudah absen"
              : "Belum absen"}
        </span>
      </div>

      <div className="my-5 border-t border-border" />
     <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-4xl font-bold tracking-tight text-text-primary tabular-nums sm:text-5xl">
            {formatTime(now, true)}
          </p>

          <p className="mt-2 text-sm text-text-secondary">
            Waktu Indonesia Barat (WIB)
          </p>
        </div>

        {!isCurrentDate ? (
          <p className="text-sm text-text-secondary">
            Muat ulang halaman untuk memperbarui status.
          </p>
        ) : hasCheckedIn ? (
          <div className="inline-flex items-center justify-center gap-2 rounded-lg bg-success-light px-5 py-3 text-sm font-semibold text-success">
            <CircleCheck size={19} />
            Sudah Absen
          </div>
        ) : (
          <Link to={ROUTES.EMPLOYEE.CHECK_IN} className="btn-primary min-h-11">
            <ClipboardCheck size={19} />
            Absen Sekarang
          </Link>
        )}
      </div>
     {isCurrentDate && hasCheckedIn && checkIn && (
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-success-light px-4 py-3 text-sm text-success">
          <CircleCheck size={18} className="shrink-0" />

          <p>
            Absensi berhasil tercatat pada{" "}
            <span className="font-semibold">{formatTimeWib(checkIn)}.</span>
          </p>
        </div>
      )}
    </section>
  );
}
