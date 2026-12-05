import { useCallback, useEffect, useRef, useState } from "react";

import type { FormEvent } from "react";

import { Link } from "react-router-dom";

import {
  Search,
  Filter,
  RotateCcw,
  RefreshCw,
  Eye,
  CircleAlert,
} from "lucide-react";

import DataTable from "../../components/common/DataTable";

import type { DataTableColumn } from "../../components/common/DataTable";

import Pagination from "../../components/common/Pagination";

import { attendanceService } from "../../services/attendance.service";

import { ROUTES } from "../../constants/routes";

import {
  formatFullDate,
  formatTimeWib,
  getJakartaDate,
} from "../../utils/date.utils";

import { getErrorMessage } from "../../utils/error.utils";

import type {
  AttendanceWithEmployee,
  AttendanceQuery,
} from "../../types/attendance.types";

import type { PaginationMeta } from "../../types/api.types";

const DEFAULT_QUERY: AttendanceQuery = {
  page: 1,
  limit: 10,
};

interface AttendanceFilters {
  search: string;
  department: string;
  startDate: string;
  endDate: string;
}

const DEFAULT_FILTERS: AttendanceFilters = {
  search: "",
  department: "",
  startDate: "",
  endDate: "",
};

export default function AttendanceMonitoringPage() {
  const [attendances, setAttendances] = useState<AttendanceWithEmployee[]>([]);

  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [query, setQuery] = useState<AttendanceQuery>(DEFAULT_QUERY);

  const [filters, setFilters] = useState<AttendanceFilters>(DEFAULT_FILTERS);

  const [filterError, setFilterError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const today = getJakartaDate();

  const fetchAttendances = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const response = await attendanceService.getAttendances(query);

      if (currentRequest !== requestId.current) {
        return;
      }

      const currentPage = query.page ?? 1;

      if (
        response.meta.totalPages > 0 &&
        currentPage > response.meta.totalPages
      ) {
        setQuery((previous) => ({
          ...previous,
          page: response.meta.totalPages,
        }));

        return;
      }

      setAttendances(response.data);
      setMeta(response.meta);
    } catch (error) {
      if (currentRequest !== requestId.current) {
        return;
      }

      setError(getErrorMessage(error, "Gagal memuat data absensi."));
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

  const handleFilterChange = (
    field: keyof AttendanceFilters,
    value: string,
  ) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFilterError(null);
  };

  const handleApplyFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFilterError(null);

    const { search, department, startDate, endDate } = filters;

    if (startDate && endDate && startDate > endDate) {
      setFilterError("Tanggal mulai tidak boleh melebihi tanggal akhir.");

      return;
    }

    if ((startDate && startDate > today) || (endDate && endDate > today)) {
      setFilterError("Tanggal filter tidak boleh melebihi hari ini.");

      return;
    }

    setQuery((previous) => ({
      page: 1,
      limit: previous.limit ?? 10,
      search: search.trim() || undefined,
      department: department.trim() || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setFilterError(null);

    setQuery((previous) => ({
      page: 1,
      limit: previous.limit ?? 10,
    }));
  };

  const handlePageChange = (nextPage: number) => {
    setQuery((previous) => ({
      ...previous,
      page: nextPage,
    }));
  };

  const handleLimitChange = (nextLimit: number) => {
    setQuery((previous) => ({
      ...previous,
      page: 1,
      limit: nextLimit,
    }));
  };

  const hasActiveFilter = Boolean(
    query.search || query.department || query.startDate || query.endDate,
  );

  const hasDraftFilter = Boolean(
    filters.search ||
    filters.department ||
    filters.startDate ||
    filters.endDate,
  );

  const columns: DataTableColumn<AttendanceWithEmployee>[] = [
    {
      key: "number",
      header: "No.",
      align: "center",
      render: (_attendance, index) => (meta.page - 1) * meta.limit + index + 1,
    },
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

              <p className="mt-1 whitespace-nowrap text-xs text-text-secondary">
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
        <span className="whitespace-nowrap text-sm">
          {attendance.employee.department}
        </span>
      ),
    },
    {
      key: "date",
      header: "Tanggal",
      render: (attendance) => (
        <span className="whitespace-nowrap text-sm">
          {formatFullDate(attendance.attendanceDate)}
        </span>
      ),
    },
    {
      key: "checkIn",
      header: "Jam Masuk",
      render: (attendance) => (
        <span className="whitespace-nowrap text-sm font-medium">
          {formatTimeWib(attendance.checkIn)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: () => (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-success-light px-2.5 py-1 text-xs font-medium text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Hadir
        </span>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      align: "center",
      render: (attendance) => (
        <Link
          to={ROUTES.HRD.ATTENDANCE_DETAIL(attendance.id)}
          title="Lihat detail absensi"
          aria-label={`Lihat detail absensi ${attendance.employee.fullName}`}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-3 py-2 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary-light"
        >
          <Eye size={16} />
          Detail
        </Link>
      ),
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Absensi Karyawan
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Pantau riwayat kehadiran seluruh karyawan.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <form onSubmit={handleApplyFilters} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label
                htmlFor="attendance-search"
                className="mb-2 block text-sm font-medium"
              >
                Pencarian
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                />

                <input
                  id="attendance-search"
                  type="search"
                  value={filters.search}
                  maxLength={150}
                  onChange={(event) =>
                    handleFilterChange("search", event.target.value)
                  }
                  placeholder="Nama, NIK, atau email..."
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="attendance-department"
                className="mb-2 block text-sm font-medium"
              >
                Departemen
              </label>

              <input
                id="attendance-department"
                type="text"
                value={filters.department}
                maxLength={100}
                onChange={(event) =>
                  handleFilterChange("department", event.target.value)
                }
                placeholder="Semua departemen"
                className="input-field"
              />
            </div>

            <div>
              <label
                htmlFor="attendance-start-date"
                className="mb-2 block text-sm font-medium"
              >
                Tanggal Mulai
              </label>

              <input
                id="attendance-start-date"
                type="date"
                value={filters.startDate}
                max={filters.endDate || today}
                onChange={(event) =>
                  handleFilterChange("startDate", event.target.value)
                }
                className="input-field min-w-0"
              />
            </div>

            <div>
              <label
                htmlFor="attendance-end-date"
                className="mb-2 block text-sm font-medium"
              >
                Tanggal Akhir
              </label>

              <input
                id="attendance-end-date"
                type="date"
                value={filters.endDate}
                min={filters.startDate || undefined}
                max={today}
                onChange={(event) =>
                  handleFilterChange("endDate", event.target.value)
                }
                className="input-field min-w-0"
              />
            </div>
          </div>

          {filterError && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg bg-danger-light p-3 text-sm text-danger"
            >
              <CircleAlert size={18} className="shrink-0" />

              {filterError}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={handleResetFilters}
              disabled={!hasActiveFilter && !hasDraftFilter}
              className="btn-secondary"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button type="submit" className="btn-primary">
              <Filter size={16} />
              Terapkan Filter
            </button>
          </div>
        </form>
      </section>

      <section className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:p-6">
          <div>
            <h2 className="text-base font-semibold">Daftar Absensi</h2>

            <p className="mt-1 text-xs text-text-secondary">
              {hasActiveFilter
                ? "Menampilkan absensi berdasarkan filter."
                : "Seluruh riwayat absensi karyawan."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {!isLoading && !error && (
              <span className="rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-text-secondary">
                {meta.total} absensi
              </span>
            )}

            <button
              type="button"
              onClick={() => void fetchAttendances()}
              disabled={isLoading}
              title="Perbarui data"
              aria-label="Perbarui data absensi"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:bg-background disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={isLoading ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={attendances}
          rowKey={(attendance) => attendance.id}
          isLoading={isLoading}
          error={error}
          onRetry={() => void fetchAttendances()}
          emptyTitle={
            hasActiveFilter ? "Absensi Tidak Ditemukan" : "Belum Ada Absensi"
          }
          emptyDescription={
            hasActiveFilter
              ? "Tidak ada absensi yang sesuai dengan filter."
              : "Data akan muncul setelah karyawan melakukan absensi."
          }
          emptyAction={
            hasActiveFilter ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-secondary"
              >
                <RotateCcw size={16} />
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
    </div>
  );
}
