import { useRef, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import toast from "react-hot-toast";

import EmployeeForm from "../../components/forms/EmployeeForm";

import type { EmployeeFormValues } from "../../components/forms/EmployeeForm";

import { employeeService } from "../../services/employee.service";

import { ROUTES } from "../../constants/routes";

import { getErrorMessage, getErrorStatus } from "../../utils/error.utils";

import type { CreateEmployeeRequest } from "../../types/employee.types";

export default function CreateEmployeePage() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [serverError, setServerError] = useState<string | null>(null);

  const submittingRef = useRef(false);

  const handleSubmit = async (values: EmployeeFormValues) => {
    if (submittingRef.current) return;

    submittingRef.current = true;

    setIsSubmitting(true);
    setServerError(null);

    try {
      const payload: CreateEmployeeRequest = {
        employeeId: values.employeeId,
        fullName: values.fullName,
        department: values.department,
        position: values.position,
        phone: values.phone || undefined,
        email: values.email,
        password: values.password,
      };

      await employeeService.createEmployee(payload);

      toast.success("Karyawan berhasil ditambahkan.");

      navigate(ROUTES.HRD.EMPLOYEES, { replace: true });
    } catch (error) {
      const status = getErrorStatus(error);

      if (status === 409) {
        setServerError("NIK atau email sudah digunakan oleh karyawan lain.");
      } else if (status === 400) {
        setServerError(
          "Data tidak valid. Periksa kembali informasi yang dimasukkan.",
        );
      } else {
        setServerError(getErrorMessage(error, "Gagal menambahkan karyawan."));
      }

      toast.error("Gagal menambahkan karyawan.");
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
            Tambah Karyawan
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Tambahkan data dan akun karyawan baru.
          </p>
        </div>
      </div>

      <EmployeeForm
        mode="create"
        isSubmitting={isSubmitting}
        serverError={serverError}
        onSubmit={handleSubmit}
        onCancel={() => navigate(ROUTES.HRD.EMPLOYEES)}
      />
    </div>
  );
}
