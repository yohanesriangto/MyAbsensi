import { CalendarDays, Clock3, History } from "lucide-react";

import { useEmployeeDashboard } from "../../hooks/useEmployeeDashboard";

import AttendanceStatusCard from "../../components/dashboard/AttendanceStatusCard";

import DashboardStatCard from "../../components/dashboard/DashboardStatCard";

import RecentAttendanceTable from "../../components/dashboard/RecentAttendanceTable";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import ErrorState from "../../components/common/ErrorState";

import { formatShortDate, formatTimeWib } from "../../utils/date.utils";
import { useEffect } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";
export default function EmployeeDashboardPage() {
  const { data, isLoading, error, refetch } = useEmployeeDashboard();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.attendanceSuccess) {
      toast.success("Absensi berhasil dicatat.", {
        id: "attendance-success",
      });

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location.state, location.pathname, navigate]);
  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <LoadingSpinner message="Memuat dashboard..." centered />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <ErrorState
          description={error || "Data dashboard tidak tersedia."}
          onRetry={() => void refetch()}
        />
      </div>
    );
  }

  const { employee, attendanceDate, summary, recentAttendances } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Halo, {employee.fullName}!
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Pantau dan kelola kehadiran Anda.
        </p>
      </div>

      <AttendanceStatusCard
        attendanceDate={attendanceDate}
        hasCheckedIn={summary.hasCheckedIn}
        checkIn={summary.checkIn}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardStatCard
          title="Jam Masuk"
          value={formatTimeWib(summary.checkIn)}
          icon={Clock3}
        />

        <DashboardStatCard
          title="Kehadiran Bulan Ini"
          value={`${summary.monthlyAttendance} hari`}
          icon={CalendarDays}
        />

        <DashboardStatCard
          title="Absensi Terakhir"
          value={formatShortDate(summary.lastAttendanceDate)}
          icon={History}
        />
      </div>

      <RecentAttendanceTable data={recentAttendances} />
    </div>
  );
}
