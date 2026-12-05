import { useState } from "react";

import type { FormEvent } from "react";

import {
  UserRound,
  ShieldCheck,
  Eye,
  EyeOff,
  Save,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import type { Employee } from "../../types/employee.types";

export interface EmployeeFormValues {
  employeeId: string;
  fullName: string;
  department: string;
  position: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type FormErrors = Partial<Record<keyof EmployeeFormValues, string>>;

interface EmployeeFormProps {
  mode: "create" | "edit";
  initialData?: Employee;
  isSubmitting?: boolean;
  serverError?: string | null;
  onSubmit: (values: EmployeeFormValues) => Promise<void>;
  onCancel: () => void;
}

export default function EmployeeForm({
  mode,
  initialData,
  isSubmitting = false,
  serverError,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const isEdit = mode === "edit";

  const [values, setValues] = useState<EmployeeFormValues>({
    employeeId: initialData?.employeeId ?? "",
    fullName: initialData?.fullName ?? "",
    department: initialData?.department ?? "",
    position: initialData?.position ?? "",
    phone: initialData?.phone ?? "",
    email: initialData?.email ?? "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (field: keyof EmployeeFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
      ...(field === "password" ? { confirmPassword: undefined } : {}),
    }));
  };

 const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    const employeeId = values.employeeId.trim();

    if (!employeeId) {
      nextErrors.employeeId = "NIK wajib diisi.";
    } else if (!/^[a-zA-Z0-9_-]+$/.test(employeeId)) {
      nextErrors.employeeId =
        "NIK hanya boleh berisi huruf, angka, tanda hubung, dan underscore.";
    } else if (employeeId.length > 30) {
      nextErrors.employeeId = "NIK maksimal 30 karakter.";
    }

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Nama lengkap wajib diisi.";
    } else if (values.fullName.trim().length > 150) {
      nextErrors.fullName = "Nama lengkap maksimal 150 karakter.";
    }

    if (!values.department.trim()) {
      nextErrors.department = "Departemen wajib diisi.";
    } else if (values.department.trim().length > 100) {
      nextErrors.department = "Departemen maksimal 100 karakter.";
    }

    if (!values.position.trim()) {
      nextErrors.position = "Jabatan wajib diisi.";
    } else if (values.position.trim().length > 100) {
      nextErrors.position = "Jabatan maksimal 100 karakter.";
    }

    if (values.phone.trim().length > 20) {
      nextErrors.phone = "Nomor telepon maksimal 20 karakter.";
    }

    const email = values.email.trim();

    if (!email) {
      nextErrors.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Format email tidak valid.";
    } else if (email.length > 150) {
      nextErrors.email = "Email maksimal 150 karakter.";
    }

    const shouldValidatePassword =
      !isEdit ||
      values.password.length > 0 ||
      values.confirmPassword.length > 0;

    if (shouldValidatePassword) {
      if (!values.password) {
        nextErrors.password = "Kata sandi wajib diisi.";
      } else if (values.password.length < 8) {
        nextErrors.password = "Kata sandi minimal 8 karakter.";
      } else if (new TextEncoder().encode(values.password).length > 72) {
        nextErrors.password = "Kata sandi maksimal 72 byte.";
      }

      if (!values.confirmPassword) {
        nextErrors.confirmPassword = "Konfirmasi kata sandi wajib diisi.";
      } else if (values.password !== values.confirmPassword) {
        nextErrors.confirmPassword = "Konfirmasi kata sandi tidak sesuai.";
      }
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting || !validate()) {
      return;
    }

    await onSubmit({
      ...values,
      employeeId: values.employeeId.trim().toUpperCase(),
      fullName: values.fullName.trim(),
      department: values.department.trim(),
      position: values.position.trim(),
      phone: values.phone.trim(),
      email: values.email.trim().toLowerCase(),
    });
  };

  const inputClass = (field: keyof EmployeeFormValues) =>
    `input-field ${errors[field] ? "border-danger focus:border-danger" : ""}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger-light p-4 text-sm text-danger"
        >
          <CircleAlert size={20} className="mt-0.5 shrink-0" />

          <span>{serverError}</span>
        </div>
      )}

      <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
        <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <UserRound size={21} className="text-primary" />

            <h2 className="text-base font-semibold">Informasi Karyawan</h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="employeeId"
                className="mb-2 block text-sm font-medium"
              >
                NIK <span className="text-danger">*</span>
              </label>

              <input
                id="employeeId"
                type="text"
                value={values.employeeId}
                maxLength={30}
                readOnly={isEdit}
                required
                aria-invalid={!!errors.employeeId}
                onChange={(event) =>
                  handleChange("employeeId", event.target.value)
                }
                placeholder="Contoh: EMP001"
                className={`${inputClass("employeeId")} ${
                  isEdit
                    ? "cursor-not-allowed bg-background text-text-secondary"
                    : ""
                }`}
              />

              {errors.employeeId ? (
                <p className="mt-1.5 text-xs text-danger">
                  {errors.employeeId}
                </p>
              ) : isEdit ? (
                <p className="mt-1.5 text-xs text-text-secondary">
                  NIK tidak dapat diubah.
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium"
              >
                Nama Lengkap <span className="text-danger">*</span>
              </label>

              <input
                id="fullName"
                type="text"
                value={values.fullName}
                maxLength={150}
                required
                aria-invalid={!!errors.fullName}
                onChange={(event) =>
                  handleChange("fullName", event.target.value)
                }
                placeholder="Masukkan nama lengkap"
                className={inputClass("fullName")}
              />

              {errors.fullName && (
                <p className="mt-1.5 text-xs text-danger">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="department"
                className="mb-2 block text-sm font-medium"
              >
                Departemen <span className="text-danger">*</span>
              </label>

              <input
                id="department"
                type="text"
                value={values.department}
                maxLength={100}
                required
                aria-invalid={!!errors.department}
                onChange={(event) =>
                  handleChange("department", event.target.value)
                }
                placeholder="Contoh: IT"
                className={inputClass("department")}
              />

              {errors.department && (
                <p className="mt-1.5 text-xs text-danger">
                  {errors.department}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="position"
                className="mb-2 block text-sm font-medium"
              >
                Jabatan <span className="text-danger">*</span>
              </label>

              <input
                id="position"
                type="text"
                value={values.position}
                maxLength={100}
                required
                aria-invalid={!!errors.position}
                onChange={(event) =>
                  handleChange("position", event.target.value)
                }
                placeholder="Contoh: Software Engineer"
                className={inputClass("position")}
              />

              {errors.position && (
                <p className="mt-1.5 text-xs text-danger">{errors.position}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                Nomor Telepon
              </label>

              <input
                id="phone"
                type="tel"
                value={values.phone}
                maxLength={20}
                aria-invalid={!!errors.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                placeholder="Masukkan nomor telepon"
                className={inputClass("phone")}
              />

              {errors.phone && (
                <p className="mt-1.5 text-xs text-danger">{errors.phone}</p>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <ShieldCheck size={21} className="text-primary" />

            <h2 className="text-base font-semibold">Informasi Akun</h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email <span className="text-danger">*</span>
              </label>

              <input
                id="email"
                type="email"
                value={values.email}
                maxLength={150}
                autoComplete="off"
                required
                aria-invalid={!!errors.email}
                onChange={(event) => handleChange("email", event.target.value)}
                placeholder="Masukkan alamat email"
                className={inputClass("email")}
              />

              {errors.email && (
                <p className="mt-1.5 text-xs text-danger">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                {isEdit ? "Kata Sandi Baru" : "Kata Sandi"}

                {!isEdit && <span className="text-danger"> *</span>}
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                  maxLength={72}
                  autoComplete="new-password"
                  required={!isEdit}
                  aria-invalid={!!errors.password}
                  onChange={(event) =>
                    handleChange("password", event.target.value)
                  }
                  placeholder="Masukkan kata sandi"
                  className={`${inputClass("password")} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={
                    showPassword
                      ? "Sembunyikan kata sandi"
                      : "Tampilkan kata sandi"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p
                className={`mt-1.5 text-xs ${
                  errors.password ? "text-danger" : "text-text-secondary"
                }`}
              >
                {errors.password ||
                  (isEdit
                    ? "Kosongkan jika tidak ingin mengubah kata sandi."
                    : "Minimal 8 karakter.")}
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium"
              >
                Konfirmasi Kata Sandi
                {(!isEdit || values.password.length > 0) && (
                  <span className="text-danger"> *</span>
                )}
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={values.confirmPassword}
                  maxLength={72}
                  autoComplete="new-password"
                  required={!isEdit || values.password.length > 0}
                  aria-invalid={!!errors.confirmPassword}
                  onChange={(event) =>
                    handleChange("confirmPassword", event.target.value)
                  }
                  placeholder="Ulangi kata sandi"
                  className={`${inputClass("confirmPassword")} pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Sembunyikan konfirmasi kata sandi"
                      : "Tampilkan konfirmasi kata sandi"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-danger">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>
        </section>
      </fieldset>

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="btn-secondary"
        >
          Batal
        </button>

        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Save size={18} />
          )}

          {isSubmitting
            ? "Menyimpan..."
            : isEdit
              ? "Simpan Perubahan"
              : "Simpan Karyawan"}
        </button>
      </div>
    </form>
  );
}
