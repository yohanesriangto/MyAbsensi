import { useCallback, useEffect, useRef, useState } from "react";

import { Link } from "react-router-dom";

import {
  Plus,
  Search,
  Pencil,
  RotateCcw,
  RefreshCw,
  UserRoundX,
  UserRoundCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import ConfirmDialog from "../../components/common/ConfirmDialog";

import { getErrorMessage, getErrorStatus } from "../../utils/error.utils";

import DataTable from "../../components/common/DataTable";

import type { DataTableColumn } from "../../components/common/DataTable";

import Pagination from "../../components/common/Pagination";

import useDebounce from "../../hooks/useDebounce";

import { employeeService } from "../../services/employee.service";

import { ROUTES } from "../../constants/routes";

import type { Employee, EmployeeQuery } from "../../types/employee.types";

import type { PaginationMeta } from "../../types/api.types";

type EmployeeStatusFilter = "all" | "active" | "inactive";

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const updatingStatusRef = useRef(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState<EmployeeStatusFilter>("all");
  const debouncedSearch = useDebounce(search.trim(), 400);
  const debouncedDepartment = useDebounce(department.trim(), 400);
  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);
  const fetchEmployees = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const params: EmployeeQuery = {
        page,
        limit,
        search: debouncedSearch || undefined,
        department: debouncedDepartment || undefined,
        isActive: status === "all" ? undefined : status === "active",
      };

      const response = await employeeService.getEmployees(params);

      if (currentRequest !== requestId.current) {
        return;
      }

      if (response.meta.totalPages > 0 && page > response.meta.totalPages) {
        setPage(response.meta.totalPages);
        return;
      }

      setEmployees(response.data);
      setMeta(response.meta);
    } catch {
      if (currentRequest !== requestId.current) {
        return;
      }

      setError("Gagal memuat data karyawan. Silakan coba lagi.");
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, [page, limit, debouncedSearch, debouncedDepartment, status]);

  useEffect(() => {
    void fetchEmployees();

    return () => {
      requestId.current += 1;
    };
  }, [fetchEmployees]);

  const handleReset = () => {
    setSearch("");
    setDepartment("");
    setStatus("all");
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
  };

  const handleLimitChange = (nextLimit: number) => {
    setLimit(nextLimit);
    setPage(1);
  };

  const hasActiveFilter =
    !!search.trim() || !!department.trim() || status !== "all";

  const isFiltering =
    search.trim() !== debouncedSearch ||
    department.trim() !== debouncedDepartment;

  const handleStatusClick = (employee: Employee) => {
    if (updatingStatusRef.current) return;

    setSelectedEmployee(employee);
  };

  const handleCloseStatusDialog = () => {
    if (updatingStatusRef.current) return;

    setSelectedEmployee(null);
  };

  const handleConfirmStatus = async () => {
    if (!selectedEmployee || updatingStatusRef.current) {
      return;
    }

    const employee = selectedEmployee;

    const shouldDeactivate = employee.isActive;

    updatingStatusRef.current = true;

    setIsUpdatingStatus(true);

    try {
      if (shouldDeactivate) {
        await employeeService.deactivateEmployee(employee.id);

        toast.success("Karyawan berhasil dinonaktifkan.");
      } else {
        await employeeService.reactivateEmployee(employee.id);

        toast.success("Karyawan berhasil diaktifkan.");
      }

      setSelectedEmployee(null);
      await fetchEmployees();
    } catch (error) {
      const status = getErrorStatus(error);

      if (status === 404) {
        toast.error("Data karyawan tidak ditemukan.");

        setSelectedEmployee(null);

        await fetchEmployees();
      } else if (status === 403) {
        toast.error(
          "Kamu tidak memiliki akses untuk mengubah status karyawan.",
        );
      } else {
        toast.error(
          getErrorMessage(
            error,
            shouldDeactivate
              ? "Gagal menonaktifkan karyawan."
              : "Gagal mengaktifkan karyawan.",
          ),
        );
      }
    } finally {
      updatingStatusRef.current = false;

      setIsUpdatingStatus(false);
    }
  };
  const columns: DataTableColumn<Employee>[] = [
    {
      key: "number",
      header: "No.",
      align: "center",
      render: (_employee, index) => (meta.page - 1) * meta.limit + index + 1,
    },
    {
      key: "employee",
      header: "Karyawan",
      render: (employee) => {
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
      key: "email",
      header: "Email",
      render: (employee) => (
        <span className="whitespace-nowrap text-sm text-text-secondary">
          {employee.email}
        </span>
      ),
    },
    {
      key: "department",
      header: "Departemen",
      render: (employee) => (
        <span className="whitespace-nowrap">{employee.department}</span>
      ),
    },
    {
      key: "position",
      header: "Jabatan",
      render: (employee) => (
        <span className="whitespace-nowrap">{employee.position}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (employee) => (
        <span
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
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

          {employee.isActive ? "Aktif" : "Nonaktif"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      align: "center",
      render: (employee) => (
        <div className="flex items-center justify-center gap-2">
          <Link
            to={ROUTES.HRD.EDIT_EMPLOYEE(employee.id)}
            title="Edit karyawan"
            aria-label={`Edit ${employee.fullName}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:border-primary hover:bg-primary-light"
          >
            <Pencil size={16} />
          </Link>
          <button
            type="button"
            onClick={() => handleStatusClick(employee)}
            disabled={isUpdatingStatus}
            title={
              employee.isActive ? "Nonaktifkan karyawan" : "Aktifkan karyawan"
            }
            aria-label={
              employee.isActive
                ? `Nonaktifkan ${employee.fullName}`
                : `Aktifkan ${employee.fullName}`
            }
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              employee.isActive
                ? "text-danger hover:border-danger hover:bg-danger-light"
                : "text-success hover:border-success hover:bg-success-light"
            }`}
          >
            {employee.isActive ? (
              <UserRoundX size={17} />
            ) : (
              <UserRoundCheck size={17} />
            )}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Data Karyawan
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Kelola data dan akun karyawan.
          </p>
        </div>

        <Link to={ROUTES.HRD.CREATE_EMPLOYEE} className="btn-primary">
          <Plus size={18} />
          Tambah Karyawan
        </Link>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5 shadow-card">
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
          <div>
            <label
              htmlFor="employee-search"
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
                id="employee-search"
                type="search"
                value={search}
                maxLength={150}
                placeholder="Cari nama, NIK, atau email..."
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="department-filter"
              className="mb-2 block text-sm font-medium"
            >
              Departemen
            </label>

            <input
              id="department-filter"
              type="text"
              value={department}
              maxLength={100}
              placeholder="Semua departemen"
              onChange={(event) => {
                setDepartment(event.target.value);
                setPage(1);
              }}
              className="input-field"
            />
          </div>

          <div>
            <label
              htmlFor="status-filter"
              className="mb-2 block text-sm font-medium"
            >
              Status
            </label>

            <select
              id="status-filter"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as EmployeeStatusFilter);

                setPage(1);
              }}
              className="input-field"
            >
              <option value="all">Semua Status</option>

              <option value="active">Aktif</option>

              <option value="inactive">Nonaktif</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleReset}
            disabled={!hasActiveFilter}
            className="btn-secondary min-h-11.5 whitespace-nowrap disabled:cursor-not-allowed"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </section>

      <section className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:p-6">
          <div>
            <h2 className="text-base font-semibold">Daftar Karyawan</h2>

            <p className="mt-1 text-xs text-text-secondary">
              {hasActiveFilter
                ? "Menampilkan hasil berdasarkan filter."
                : "Seluruh data karyawan terdaftar."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {!isLoading && !isFiltering && !error && (
              <span className="rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-text-secondary">
                {meta.total} karyawan
              </span>
            )}

            <button
              type="button"
              onClick={() => void fetchEmployees()}
              disabled={isLoading || isFiltering}
              title="Perbarui data"
              aria-label="Perbarui data karyawan"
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
          data={employees}
          rowKey={(employee) => employee.id}
          isLoading={isLoading || isFiltering}
          error={error}
          onRetry={() => void fetchEmployees()}
          emptyTitle={
            hasActiveFilter ? "Karyawan Tidak Ditemukan" : "Belum Ada Karyawan"
          }
          emptyDescription={
            hasActiveFilter
              ? "Coba gunakan kata kunci atau filter lainnya."
              : "Tambahkan karyawan untuk memulai."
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
            ) : (
              <Link to={ROUTES.HRD.CREATE_EMPLOYEE} className="btn-primary">
                <Plus size={17} />
                Tambah Karyawan
              </Link>
            )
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
              disabled={isLoading || isFiltering}
            />
          </div>
        )}
      </section>
      <ConfirmDialog
        isOpen={selectedEmployee !== null}
        onClose={handleCloseStatusDialog}
        onConfirm={handleConfirmStatus}
        title={
          selectedEmployee?.isActive
            ? "Nonaktifkan Karyawan?"
            : "Aktifkan Karyawan?"
        }
        description={
          selectedEmployee?.isActive
            ? `Apakah kamu yakin ingin menonaktifkan akun ${selectedEmployee.fullName}? Karyawan tidak dapat login atau melakukan absensi, tetapi seluruh riwayat absensinya tetap tersimpan.`
            : `Apakah kamu yakin ingin mengaktifkan kembali akun ${selectedEmployee?.fullName ?? ""}? Karyawan dapat kembali login dan melakukan absensi.`
        }
        confirmText={selectedEmployee?.isActive ? "Nonaktifkan" : "Aktifkan"}
        cancelText="Batal"
        variant={selectedEmployee?.isActive ? "danger" : "success"}
        isLoading={isUpdatingStatus}
      />
    </div>
  );
}
