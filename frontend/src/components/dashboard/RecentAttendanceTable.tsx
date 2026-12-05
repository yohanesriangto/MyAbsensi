import { Link } from "react-router-dom";

import { ArrowRight, CircleCheck } from "lucide-react";

import DataTable from "../common/DataTable";

import type { DataTableColumn } from "../common/DataTable";

import type { DashboardAttendance } from "../../types/dashboard.types";

import { ROUTES } from "../../constants/routes";

import { formatDate, formatTimeWib } from "../../utils/date.utils";

interface RecentAttendanceTableProps {
  data: DashboardAttendance[];
}

const columns: DataTableColumn<DashboardAttendance>[] = [
  {
    key: "attendanceDate",
    header: "Tanggal",
    render: (attendance) => (
      <span className="font-medium text-text-primary">
        {formatDate(attendance.attendanceDate)}
      </span>
    ),
  },
  {
    key: "checkIn",
    header: "Jam Masuk",
    render: (attendance) => (
      <span className="text-text-secondary">
        {formatTimeWib(attendance.checkIn)}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: () => (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-success-light px-2.5 py-1 text-xs font-medium text-success">
        <CircleCheck size={14} />
        Hadir
      </span>
    ),
  },
];

export default function RecentAttendanceTable({
  data,
}: RecentAttendanceTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-5 sm:px-6">
        <h2 className="text-base font-semibold text-text-primary">
          Riwayat Absensi Terakhir
        </h2>

        <Link
          to={ROUTES.EMPLOYEE.HISTORY}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-dark"
        >
          Lihat semua
          <ArrowRight size={16} />
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={data}
        rowKey={(attendance) => attendance.id}
        emptyTitle="Belum ada riwayat absensi"
        emptyDescription="Riwayat kehadiran Anda akan muncul di sini."
      />
    </section>
  );
}
