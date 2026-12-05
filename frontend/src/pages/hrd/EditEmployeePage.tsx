import { useCallback, useEffect, useRef, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { ArrowLeft, LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";

import toast from "react-hot-toast";

import EmployeeForm from "../../components/forms/EmployeeForm";

import type { EmployeeFormValues } from "../../components/forms/EmployeeForm";

import { employeeService } from "../../services/employee.service";

import { ROUTES } from "../../constants/routes";

import { getErrorMessage, getErrorStatus } from "../../utils/error.utils";

import type {
  Employee,
  UpdateEmployeeRequest,
} from "../../types/employee.types";

export default function EditEmployeePage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const employeeId = Number(id);

  const isValidId =
    /^\d+$/.test(id ?? "") &&
    Number.isSafeInteger(employeeId) &&
    employeeId > 0;

  const [employee, setEmployee] = useState<Employee | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [loadError, setLoadError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [serverError, setServerError] = useState<string | null>(null);

  const requestId = useRef(0);

  const submittingRef = useRef(false);

  const fetchEmployee = useCallback(async () => {
    const currentRequest = ++requestId.current;

    if (!isValidId) {
      setEmployee(null);
      setLoadError("ID karyawan tidak valid.");
      setIsLoading(false);

      return;
    }

    setIsLoading(true);
    setLoadError(null);
    setEmployee(null);
    setServerError(null);

    try {
      const response = await employeeService.getEmployeeById(employeeId);

      if (currentRequest !== requestId.current) {
        return;
      }

      setEmployee(response.data);
    } catch (error) {
      if (currentRequest !== requestId.current) {
        return;
      }

      if (getErrorStatus(error) === 404) {
        setLoadError("Data karyawan tidak ditemukan.");
      } else {
        setLoadError("Gagal memuat data karyawan.");
      }
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, [employeeId, isValidId]);

  useEffect(() => {
    void fetchEmployee();

    return () => {
      requestId.current += 1;
    };
  }, [fetchEmployee]);

  const handleSubmit = async (values: EmployeeFormValues) => {
    if (!employee || employee.id !== employeeId || submittingRef.current) {
      return;
    }

    submittingRef.current = true;

    setIsSubmitting(true);
    setServerError(null);

    try {
      const payload: UpdateEmployeeRequest = {
        fullName: values.fullName,
        department: values.department,
        position: values.position,
        phone: values.phone || null,
        email: values.email,
      };

      if (values.password.length > 0) {
        payload.password = values.password;
      }

      await employeeService.updateEmployee(employeeId, payload);

      toast.success("Data karyawan berhasil diperbarui.");

      navigate(ROUTES.HRD.EMPLOYEES, { replace: true });
    } catch (error) {
      const status = getErrorStatus(error);

      if (status === 409) {
        setServerError("Email sudah digunakan oleh akun lain.");
      } else if (status === 404) {
        setServerError("Data karyawan tidak ditemukan.");
      } else if (status === 400) {
        setServerError(
          "Data tidak valid. Periksa kembali informasi yang dimasukkan.",
        );
      } else {
        setServerError(
          getErrorMessage(error, "Gagal memperbarui data karyawan."),
        );
      }

      toast.error("Gagal memperbarui data karyawan.");
    } finally {
      submittingRef.current = false;

      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <div className="flex items-start gap-4">
        <Link
          to={ROUTES.HRD.EMPLOYEES}
          aria-label="Kembali ke data karyawan"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:bg-background"
        >
          <ArrowLeft size={20} />
        </Link>

        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Edit Karyawan
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Perbarui informasi karyawan.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex min-h-100 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-surface">
          <LoaderCircle size={32} className="animate-spin text-primary" />

          <p className="text-sm text-text-secondary">Memuat data karyawan...</p>
        </div>
      ) : loadError || !employee || employee.id !== employeeId ? (
        <div className="flex min-h-100 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-surface p-6 text-center">
          <div className="rounded-full bg-danger-light p-4">
            <CircleAlert size={32} className="text-danger" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">Data Tidak Tersedia</h2>

            <p className="mt-2 text-sm text-text-secondary">
              {loadError || "Data karyawan tidak ditemukan."}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link to={ROUTES.HRD.EMPLOYEES} className="btn-secondary">
              Kembali
            </Link>

            {isValidId && (
              <button
                type="button"
                onClick={() => void fetchEmployee()}
                className="btn-primary"
              >
                <RefreshCw size={16} />
                Coba Lagi
              </button>
            )}
          </div>
        </div>
      ) : (
        <EmployeeForm
          key={employee.id}
          mode="edit"
          initialData={employee}
          isSubmitting={isSubmitting}
          serverError={serverError}
          onSubmit={handleSubmit}
          onCancel={() => navigate(ROUTES.HRD.EMPLOYEES)}
        />
      )}
    </div>
  );
}
