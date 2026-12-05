import { useRef, useState } from "react";

import {
  UserRound,
  BriefcaseBusiness,
  RefreshCw,
  ShieldCheck,
  Info,
  CalendarDays,
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../../hooks/useAuth";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import { formatFullDate } from "../../utils/date.utils";

import { getErrorMessage } from "../../utils/error.utils";

interface ProfileInformationItemProps {
  label: string;
  value?: string | number | null;
}

function ProfileInformationItem({ label, value }: ProfileInformationItemProps) {
  const hasValue = value !== null && value !== undefined && value !== "";

  return (
    <div className="min-w-0">
      <p className="text-sm text-text-secondary">{label}</p>

      <p
        className={`mt-2 wrap-break-word text-sm font-medium ${
          hasValue ? "text-text-primary" : "text-text-muted"
        }`}
      >
        {hasValue ? value : "Belum diisi"}
      </p>
    </div>
  );
}

export default function ProfilePage() {
  const { user, isHrd, refreshProfile } = useAuth();

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshingRef = useRef(false);

  const handleRefreshProfile = async () => {
    if (refreshingRef.current) return;

    refreshingRef.current = true;
    setIsRefreshing(true);

    try {
      await refreshProfile();

      toast.success("Informasi profil berhasil diperbarui.");
    } catch (error) {
      toast.error(
        getErrorMessage(error, "Gagal memperbarui informasi profil."),
      );
    } finally {
      refreshingRef.current = false;
      setIsRefreshing(false);
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <LoadingSpinner centered message="Memuat profil..." />
      </div>
    );
  }

  const employee = user.employee;

  const displayName =
    employee?.fullName || (isHrd ? "Administrator HRD" : user.employeeId);

  const roleLabel = isHrd ? "HRD" : "Karyawan";

  const displaySubtitle = employee
    ? `${employee.position} · ${employee.department}`
    : isHrd
      ? "Human Resources"
      : user.email;

  const initials =
    isHrd && !employee
      ? "HR"
      : displayName
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word.charAt(0))
          .join("")
          .toUpperCase();

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Profil Saya
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Lihat informasi profil dan akun kamu.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleRefreshProfile()}
          disabled={isRefreshing}
          className="btn-secondary"
        >
          <RefreshCw size={17} className={isRefreshing ? "animate-spin" : ""} />

          {isRefreshing ? "Memperbarui..." : "Perbarui"}
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <div className="h-24 bg-primary-light sm:h-28" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="relative -mt-10 flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 font-heading text-3xl font-bold text-primary shadow-card">
              {initials}
            </div>
            <div className="min-w-0 flex-1 sm:pb-1">
              <h2 className="wrap-break-word font-heading text-xl font-bold sm:text-2xl">
                {displayName}
              </h2>

              <p className="mt-1 wrap-break-word text-sm text-text-secondary">
                {displaySubtitle}
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1.5 text-xs font-medium text-primary">
              <ShieldCheck size={14} />

              {roleLabel}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                user.isActive
                  ? "bg-success-light text-success"
                  : "bg-danger-light text-danger"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  user.isActive ? "bg-success" : "bg-danger"
                }`}
              />

              {user.isActive ? "Akun Aktif" : "Akun Nonaktif"}
            </span>
          </div>
        </div>
      </section>
      <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="text-base font-semibold">Informasi Akun</h2>

            <p className="mt-1 text-xs text-text-secondary">
              Informasi akun yang digunakan untuk masuk ke sistem.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <ProfileInformationItem
            label="Nomor Induk Karyawan"
            value={user.employeeId}
          />

          <ProfileInformationItem label="Email" value={user.email} />

          <ProfileInformationItem label="Role" value={roleLabel} />

          <ProfileInformationItem
            label="Status Akun"
            value={user.isActive ? "Aktif" : "Nonaktif"}
          />
        </div>
      </section>
      {employee && (
        <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
              <BriefcaseBusiness size={21} />
            </div>

            <div>
              <h2 className="text-base font-semibold">Informasi Karyawan</h2>

              <p className="mt-1 text-xs text-text-secondary">
                Informasi pekerjaan dan kontak karyawan.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <ProfileInformationItem
              label="Nama Lengkap"
              value={employee.fullName}
            />

            <ProfileInformationItem
              label="Departemen"
              value={employee.department}
            />

            <ProfileInformationItem label="Jabatan" value={employee.position} />

            <ProfileInformationItem
              label="Nomor Telepon"
              value={employee.phone}
            />
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-lg bg-background p-4">
            <Info size={18} className="mt-0.5 shrink-0 text-text-secondary" />

            <p className="text-sm leading-relaxed text-text-secondary">
              Hubungi HRD jika terdapat informasi yang perlu diperbarui.
            </p>
          </div>
        </section>
      )}
      <section className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
            <CalendarDays size={21} />
          </div>

          <div>
            <h2 className="text-base font-semibold">Informasi Tambahan</h2>

            <p className="mt-1 text-xs text-text-secondary">
              Informasi pencatatan akun.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <ProfileInformationItem
            label="Akun Dibuat"
            value={formatFullDate(user.createdAt)}
          />

          <ProfileInformationItem
            label="Data Akun Terakhir Diperbarui"
            value={formatFullDate(user.updatedAt)}
          />
        </div>
      </section>
    </div>
  );
}
