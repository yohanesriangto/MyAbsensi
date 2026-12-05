import { useCallback, useEffect, useRef, useState } from "react";

import type { FormEvent } from "react";

import {
  Eye,
  Filter,
  RotateCcw,
  CalendarDays,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import DataTable from "../../components/common/DataTable";

import type { DataTableColumn } from "../../components/common/DataTable";

import Pagination from "../../components/common/Pagination";

import AttendanceDetailModal from "../../components/common/AttendanceDetailModal";

import { attendanceService } from "../../services/attendance.service";

import {
  formatFullDate,
  formatTimeWib,
  getJakartaDate,
} from "../../utils/date.utils";

import type {
  Attendance,
  MyAttendanceQuery,
} from "../../types/attendance.types";

import type { PaginationMeta } from "../../types/api.types";

export default function AttendanceHistoryPage() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);

  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [query, setQuery] = useState<MyAttendanceQuery>({
    page: 1,
    limit: 10,
  });

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterError, setFilterError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAttendance, setSelectedAttendance] =
    useState<Attendance | null>(null);

  const requestId = useRef(0);

  const today = getJakartaDate(new Date());

  const fetchAttendances = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const response = await attendanceService.getMyAttendances(query);

      if (currentRequest !== requestId.current) {
        return;
      }

      setAttendances(response.data);
      setMeta(response.meta);
    } catch {
      if (currentRequest !== requestId.current) {
        return;
      }

      setError("Gagal memuat riwayat absensi. Silakan coba lagi.");
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, [query]);

  useEffect(() => {
    void fetchAttendances();

    return () => {
      requestId.current += 1;
    };
  }, [fetchAttendances]);

  const handleFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFilterError(null);

    if (startDate && endDate && startDate > endDate) {
      setFilterError("Tanggal awal tidak boleh melebihi tanggal akhir.");

      return;
    }

    if (startDate > today || endDate > today) {
      setFilterError("Tanggal tidak boleh melebihi hari ini.");

      return;
    }

    setQuery((previous) => ({
      ...previous,
      page: 1,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    }));
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setFilterError(null);

    setQuery((previous) => ({
      page: 1,
      limit: previous.limit ?? 10,
    }));
  };

  const handlePageChange = (page: number) => {
    setQuery((previous) => ({
      ...previous,
      page,
    }));
  };

  const handleLimitChange = (limit: number) => {
    setQuery((previous) => ({
      ...previous,
      page: 1,
      limit,
    }));
  };

  const hasActiveFilter = !!query.startDate || !!query.endDate;

  const columns: DataTableColumn<Attendance>[] = [
    {
      key: "number",
      header: "No.",
      align: "center",
      render: (_attendance, index) => (meta.page - 1) * meta.limit + index + 1,
    },
    {
      key: "attendanceDate",
      header: "Tanggal",
      render: (attendance) => (
        <div className="flex items-center gap-2.5">
          <CalendarDays size={17} className="shrink-0 text-text-muted" />

          <span className="whitespace-nowrap font-medium">
            {formatFullDate(attendance.attendanceDate)}
          </span>
        </div>
      ),
    },
    {
      key: "checkIn",
      header: "Jam Masuk",
      render: (attendance) => (
        <span className="whitespace-nowrap tabular-nums">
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
      key: "actions",
      header: "Aksi",
      align: "center",
      render: (attendance) => (
        <button
          type="button"
          onClick={() => setSelectedAttendance(attendance)}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-3 py-2 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary-light"
        >
          <Eye size={16} />
          Detail
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Riwayat Absensi
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Lihat riwayat kehadiran Anda.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <form onSubmit={handleFilter}>
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_auto]">
            <div>
              <label
                htmlFor="startDate"
                className="mb-2 block text-sm font-medium"
              >
                Dari Tanggal
              </label>

              <input
                id="startDate"
                type="date"
                value={startDate}
                max={endDate || today}
                onChange={(event) => {
                  setStartDate(event.target.value);
                  setFilterError(null);
                }}
                className="input-field"
              />
            </div>

            <div>
              <label
                htmlFor="endDate"
                className="mb-2 block text-sm font-medium"
              >
                Sampai Tanggal
              </label>

              <input
                id="endDate"
                type="date"
                value={endDate}
                min={startDate || undefined}
                max={today}
                onChange={(event) => {
                  setEndDate(event.target.value);
                  setFilterError(null);
                }}
                className="input-field"
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:col-span-2 xl:col-span-1">
              <button
                type="button"
                onClick={handleReset}
                disabled={isLoading}
                className="btn-secondary flex-1 whitespace-nowrap xl:flex-none"
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1 whitespace-nowrap xl:flex-none"
              >
                <Filter size={16} />
                Terapkan Filter
              </button>
            </div>
          </div>

          {filterError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 text-sm text-danger"
            >
              <CircleAlert size={17} className="shrink-0" />

              {filterError}
            </div>
          )}
        </form>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:p-6">
          <div>
            <h2 className="text-base font-semibold">Daftar Absensi</h2>

            <p className="mt-1 text-xs text-text-secondary">
              {hasActiveFilter
                ? "Menampilkan hasil berdasarkan filter."
                : "Seluruh riwayat absensi Anda."}
            </p>
          </div>

          {!isLoading && !error && (
            <span className="rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-text-secondary">
              {meta.total} data
            </span>
          )}
        </div>

        <DataTable
          columns={columns}
          data={attendances}
          rowKey={(attendance) => attendance.id}
          isLoading={isLoading}
          error={error}
          onRetry={() => void fetchAttendances()}
          emptyTitle={
            hasActiveFilter ? "Tidak Ada Hasil" : "Belum Ada Riwayat Absensi"
          }
          emptyDescription={
            hasActiveFilter
              ? "Tidak ada absensi pada rentang tanggal yang dipilih."
              : "Riwayat akan muncul setelah Anda melakukan absensi."
          }
          emptyAction={
            hasActiveFilter ? (
              <button
                type="button"
                onClick={handleReset}
                className="btn-secondary"
              >
                Reset Filter
              </button>
            ) : undefined
          }
        />

        {!error && meta.total > 0 && (
          <div className="border-t border-border p-4 sm:p-5">
            <Pagination
              page={meta.page}
              limit={meta.limit}
              total={meta.total}
              totalPages={meta.totalPages}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
              pageSizeOptions={[5, 10, 20, 50]}
              disabled={isLoading}
            />
          </div>
        )}
      </section>

      <AttendanceDetailModal
        attendance={selectedAttendance}
        isOpen={selectedAttendance !== null}
        onClose={() => setSelectedAttendance(null)}
      />
    </div>
  );
}
