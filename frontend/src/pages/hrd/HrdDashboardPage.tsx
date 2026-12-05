import { useCallback, useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import {
  Users,
  UserCheck,
  UserRoundX,
  TrendingUp,
  RefreshCw,
  CalendarDays,
  ArrowRight,
  Eye,
  LoaderCircle,
  CircleAlert,
  CircleCheck,
} from "lucide-react";

import DashboardStatCard from "../../components/common/DashboardStatCard";

import DataTable from "../../components/common/DataTable";

import type { DataTableColumn } from "../../components/common/DataTable";

import { dashboardService } from "../../services/dashboard.service";

import { ROUTES } from "../../constants/routes";

import { formatFullDate, formatTimeWib } from "../../utils/date.utils";

import type {
  HrdDashboardResponse,
  HrdRecentAttendance,
} from "../../types/dashboard.types";

export default function HrdDashboardPage() {
  const [dashboard, setDashboard] = useState<HrdDashboardResponse | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const fetchDashboard = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const response = await dashboardService.getHrdDashboard();

      if (currentRequest !== requestId.current) {
        return;
      }

      setDashboard(response);
    } catch {
      if (currentRequest !== requestId.current) {
        return;
      }

      setError("Gagal memuat dashboard. Silakan coba lagi.");
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchDashboard();

    return () => {
      requestId.current += 1;
    };
  }, [fetchDashboard]);

  const columns: DataTableColumn<HrdRecentAttendance>[] = [
    {
      key: "employee",
      header: "Karyawan",
      render: (attendance) => {
        const employee = attendance.employee;

        const initials = employee.fullName
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word.charAt(0))
          .join("")
          .toUpperCase();

        return (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-semibold text-primary">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="whitespace-nowrap text-sm font-medium">
                {employee.fullName}
              </p>

              <p className="mt-1 text-xs text-text-secondary">
                {employee.employeeId}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      key: "department",
      header: "Departemen",
      render: (attendance) => (
        <span className="whitespace-nowrap">
          {attendance.employee.department}
        </span>
      ),
    },
    {
      key: "date",
      header: "Tanggal",
      render: (attendance) => (
        <span className="whitespace-nowrap">
          {formatFullDate(attendance.attendanceDate)}
        </span>
      ),
    },
    {
      key: "checkIn",
      header: "Jam Masuk",
      render: (attendance) => (
        <span className="whitespace-nowrap font-medium tabular-nums">
          {formatTimeWib(attendance.checkIn)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: () => (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-success-light px-2.5 py-1 text-xs font-medium text-success">
          <CircleCheck size={14} />
          Hadir
        </span>
      ),
    },
    {
      key: "action",
      header: "Aksi",
      align: "center",
      render: (attendance) => (
        <Link
          to={ROUTES.HRD.ATTENDANCE_DETAIL(attendance.id)}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-3 py-2 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary-light"
        >
          <Eye size={16} />
          Detail
        </Link>
      ),
    },
  ];

  if (isLoading && !dashboard) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <LoaderCircle size={36} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">Memuat dashboard...</p>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full bg-danger-light p-4">
          <CircleAlert size={32} className="text-danger" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">Dashboard Tidak Tersedia</h2>

          <p className="mt-2 text-sm text-text-secondary">
            {error || "Data dashboard tidak tersedia."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchDashboard()}
          className="btn-primary"
        >
          <RefreshCw size={17} />
          Coba Lagi
        </button>
      </div>
    );
  }

  const { summary, recentAttendances } = dashboard;

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Beranda
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Ringkasan kehadiran karyawan hari ini.
          </p>

          <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
            <CalendarDays size={16} />

            {formatFullDate(dashboard.attendanceDate)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => void fetchDashboard()}
          disabled={isLoading}
          className="btn-secondary"
        >
          <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />

          {isLoading ? "Memuat..." : "Perbarui"}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-danger/20 bg-danger-light p-4 text-sm text-danger"
        >
          <CircleAlert size={19} className="shrink-0" />

          <p>Gagal memperbarui dashboard. Data terakhir masih ditampilkan.</p>
        </div>
      )}

      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Total Karyawan"
          value={summary.totalEmployees.toLocaleString("id-ID")}
          description={`${summary.activeEmployees} aktif · ${summary.inactiveEmployees} nonaktif`}
          icon={Users}
          variant="primary"
        />

        <DashboardStatCard
          title="Sudah Absen"
          value={summary.checkedInToday.toLocaleString("id-ID")}
          description="Kehadiran hari ini"
          icon={UserCheck}
          variant="success"
        />

        <DashboardStatCard
          title="Belum Absen"
          value={summary.notCheckedInToday.toLocaleString("id-ID")}
          description="Karyawan aktif belum absen"
          icon={UserRoundX}
          variant="warning"
        />

        <DashboardStatCard
          title="Tingkat Kehadiran"
          value={`${summary.attendanceRate.toLocaleString("id-ID", {
            maximumFractionDigits: 1,
          })}%`}
          description="Persentase kehadiran hari ini"
          icon={TrendingUp}
          variant="primary"
        />
      </div>

      <section className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:p-6">
          <div>
            <h2 className="text-base font-semibold">Absensi Terbaru</h2>

            <p className="mt-1 text-sm text-text-secondary">
              Aktivitas absensi karyawan terakhir.
            </p>
          </div>

          <Link
            to={ROUTES.HRD.ATTENDANCES}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            Lihat Semua
            <ArrowRight size={16} />
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={recentAttendances}
          rowKey={(attendance) => attendance.id}
          emptyTitle="Belum Ada Absensi"
          emptyDescription="Aktivitas absensi karyawan akan ditampilkan di sini."
        />
      </section>
    </div>
  );
}
