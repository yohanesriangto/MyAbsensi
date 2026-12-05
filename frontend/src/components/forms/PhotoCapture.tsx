import { useEffect, useRef, useState } from "react";

import Webcam from "react-webcam";

import {
  Camera,
  RefreshCw,
  Trash2,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
} from "lucide-react";

import { dataUrlToFile, validatePhoto } from "../../utils/file.utils";

interface PhotoCaptureProps {
  value: File | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
}

const videoConstraints = {
  facingMode: "user",
  width: { ideal: 1280 },
  height: { ideal: 720 },
};

export default function PhotoCapture({
  value,
  onChange,
  disabled = false,
}: PhotoCaptureProps) {
  const webcamRef = useRef<Webcam>(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    if (!value) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(value);

    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [value]);

  const openCamera = () => {
    if (disabled) return;

    setError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Kamera tidak tersedia. Gunakan HTTPS atau localhost.");
      return;
    }

    setCameraReady(false);
    setCameraOpen(true);
  };

  const closeCamera = () => {
    setCameraOpen(false);
    setCameraReady(false);
  };

  const handleCapture = async () => {
    if (disabled || isCapturing || !cameraReady) {
      return;
    }

    setError(null);
    setIsCapturing(true);

    try {
      const screenshot = webcamRef.current?.getScreenshot();

      if (!screenshot) {
        throw new Error("Foto tidak berhasil diambil.");
      }

      const file = await dataUrlToFile(
        screenshot,
        `attendance-${Date.now()}.jpg`,
      );

      const validationError = validatePhoto(file);

      if (validationError) {
        setError(validationError);
        return;
      }

      onChange(file);
      closeCamera();
    } catch {
      setError("Gagal mengambil foto. Silakan coba lagi.");
    } finally {
      setIsCapturing(false);
    }
  };

  const handleRemove = () => {
    onChange(null);
    setError(null);
    closeCamera();
  };

  return (
    <section className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-2.5">
        <Camera size={21} className="text-primary" />

        <h2 className="text-base font-semibold">Foto Absensi</h2>
      </div>

      <p className="mt-2 text-sm text-text-secondary">
        Ambil foto langsung melalui kamera perangkat Anda.
      </p>

      <div className="relative mt-5 flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
        {cameraOpen ? (
          <>
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              screenshotQuality={0.85}
              videoConstraints={videoConstraints}
              onUserMedia={() => setCameraReady(true)}
              onUserMediaError={() => {
                closeCamera();

                setError(
                  "Kamera tidak dapat diakses. Periksa izin kamera pada browser.",
                );
              }}
              className="h-full w-full object-contain"
            />

            {!cameraReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background">
                <LoaderCircle size={32} className="animate-spin text-primary" />

                <p className="text-sm text-text-secondary">
                  Menyiapkan kamera...
                </p>
              </div>
            )}
          </>
        ) : previewUrl ? (
          <img
            src={previewUrl}
            alt="Preview foto absensi"
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 p-6 text-text-muted">
            <Camera size={40} strokeWidth={1.5} />

            <p className="text-sm">Belum ada foto</p>
          </div>
        )}
      </div>
     {value && !cameraOpen && (
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-success">
          <CircleCheck size={18} />
          Foto berhasil diambil
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg bg-danger-light p-3 text-sm text-danger"
        >
          <CircleAlert size={18} className="mt-0.5 shrink-0" />

          <span>{error}</span>
        </div>
      )}

      <div className="mt-5 space-y-2.5">
        {cameraOpen ? (
          <>
            <button
              type="button"
              onClick={handleCapture}
              disabled={disabled || !cameraReady || isCapturing}
              className="btn-primary w-full disabled:cursor-not-allowed"
            >
              {isCapturing ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Camera size={18} />
              )}

              {isCapturing ? "Memproses..." : "Ambil Foto"}
            </button>

            <button
              type="button"
              onClick={closeCamera}
              disabled={disabled || isCapturing}
              className="btn-secondary w-full"
            >
              Tutup Kamera
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={openCamera}
              disabled={disabled}
              className={value ? "btn-secondary w-full" : "btn-primary w-full"}
            >
              {value ? <RefreshCw size={18} /> : <Camera size={18} />}

              {value ? "Ambil Ulang" : "Buka Kamera"}
            </button>

            {value && (
              <button
                type="button"
                onClick={handleRemove}
                disabled={disabled}
                className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-danger transition-colors hover:bg-danger-light disabled:opacity-50"
              >
                <Trash2 size={17} />
                Hapus Foto
              </button>
            )}
          </>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-secondary">
        Foto diambil langsung melalui kamera dan disimpan setelah Anda mengirim
        absensi.
      </p>
    </section>
  );
}
