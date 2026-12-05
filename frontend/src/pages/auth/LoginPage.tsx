import { useState } from "react";
import type { FormEvent } from "react";

import { Eye, EyeOff, CircleAlert } from "lucide-react";

import { Button, Input } from "../../components/ui";

import AuthLayout from "../../layouts/AuthLayout";

import { useAuth } from "../../hooks/useAuth";

import { getErrorStatus } from "../../utils/error.utils";

interface LoginFormErrors {
  username?: string;
  password?: string;
}

export default function LoginPage() {
  const { login, isLoading } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<LoginFormErrors>({});

  const [serverError, setServerError] = useState("");

  const validateForm = (): boolean => {
    const newErrors: LoginFormErrors = {};

    if (!username.trim()) {
      newErrors.username = "Email atau NIK wajib diisi.";
    } else if (username.trim().length > 150) {
      newErrors.username = "Email atau NIK maksimal 150 karakter.";
    }

    if (!password) {
      newErrors.password = "Kata sandi wajib diisi.";
    } else if (password.length > 72) {
      newErrors.password = "Kata sandi maksimal 72 karakter.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;

    setServerError("");

    if (!validateForm()) return;

    try {
      await login({
        username: username.trim(),
        password,
      });
    } catch (error) {
      const status = getErrorStatus(error);

      switch (status) {
        case 400:
          setServerError("Periksa kembali email, NIK, dan kata sandi Anda.");
          break;

        case 401:
          setServerError("Email, NIK, atau kata sandi tidak sesuai.");
          break;

        case 403:
          setServerError("Akun Anda tidak memiliki akses. Hubungi admin.");
          break;

        case 500:
        case 502:
        case 503:
        case 504:
          setServerError("Terjadi gangguan pada server. Silakan coba lagi.");
          break;

        default:
          setServerError(
            "Tidak dapat masuk. Periksa koneksi Anda atau coba lagi.",
          );
      }
    }
  };

  return (
    <AuthLayout>
      <div className="mb-7 text-center">
        <h1 className="font-heading text-2xl font-bold tracking-tight text-text-primary">
          Selamat datang
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          Masuk untuk mengakses akun Anda.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-lg border border-red-200 bg-danger-light p-3.5 text-sm text-danger"
        >
          <CircleAlert
            size={18}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />

          <p className="leading-relaxed">{serverError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          id="username"
          name="username"
          label="Email atau NIK"
          type="text"
          placeholder="Masukkan email atau NIK"
          autoComplete="username"
          maxLength={150}
          value={username}
          disabled={isLoading}
          error={errors.username}
          onChange={(event) => {
            setUsername(event.target.value);

            setErrors((previous) => ({
              ...previous,
              username: undefined,
            }));

            setServerError("");
          }}
        />

        <Input
          id="password"
          name="password"
          label="Kata sandi"
          type={showPassword ? "text" : "password"}
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          maxLength={72}
          value={password}
          disabled={isLoading}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value);

            setErrors((previous) => ({
              ...previous,
              password: undefined,
            }));

            setServerError("");
          }}
          rightIcon={
            <button
              type="button"
              disabled={isLoading}
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={
                showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
              }
              className="pointer-events-auto flex items-center justify-center rounded-md p-1 text-text-muted transition-colors hover:text-text-primary"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
        />

        <Button
          type="submit"
          fullWidth
          isLoading={isLoading}
          disabled={isLoading}
          className="mt-2 h-11"
        >
          {isLoading ? "Memproses..." : "Masuk"}
        </Button>
      </form>

      <p className="mt-7 text-center text-xs leading-relaxed text-text-secondary">
        Kendala masuk? Hubungi admin.
      </p>
    </AuthLayout>
  );
}
