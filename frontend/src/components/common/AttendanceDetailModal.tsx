import {
  CalendarDays,
  Clock3,
  Camera,
  MapPin,
  CircleCheck,
} from "lucide-react";

import Modal from "../ui/Modal";

import AttendancePhoto from "./AttendancePhoto";

import LocationMap from "../maps/LocationMap";

import { formatFullDate, formatTimeWib } from "../../utils/date.utils";

import type { Attendance } from "../../types/attendance.types";

interface AttendanceDetailModalProps {
  attendance: Attendance | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function AttendanceDetailModal({
  attendance,
  isOpen,
  onClose,
}: AttendanceDetailModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Detail Absensi"
      size="2xl"
      footer={
        <button type="button" onClick={onClose} className="btn-secondary">
          Tutup
        </button>
      }
    >
      {isOpen && attendance && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-background p-4">
              <CalendarDays size={22} className="shrink-0 text-primary" />

              <div>
                <p className="text-xs text-text-secondary">Tanggal Absensi</p>

                <p className="mt-1 text-sm font-semibold">
                  {formatFullDate(attendance.attendanceDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-background p-4">
              <Clock3 size={22} className="shrink-0 text-primary" />

              <div>
                <p className="text-xs text-text-secondary">Jam Masuk</p>

                <p className="mt-1 text-sm font-semibold">
                  {formatTimeWib(attendance.checkIn)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">
              Status Kehadiran
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-light px-3 py-1.5 text-xs font-medium text-success">
              <CircleCheck size={15} />
              Hadir
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex items-center gap-2">
                <Camera size={18} className="text-primary" />

                <h3 className="text-sm font-semibold">Foto Absensi</h3>
              </div>

              <AttendancePhoto
                key={attendance.id}
                attendanceId={attendance.id}
                className="min-h-60"
              />
            </div>

            <div className="min-w-0 space-y-3">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-primary" />

                <h3 className="text-sm font-semibold">Lokasi Absensi</h3>
              </div>

              <div className="h-60 overflow-hidden rounded-xl border border-border">
                <LocationMap
                  latitude={attendance.latitude}
                  longitude={attendance.longitude}
                  accuracy={attendance.locationAccuracy}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-background p-3">
                  <p className="text-xs text-text-secondary">Latitude</p>

                  <p className="mt-1 break-all text-xs font-medium tabular-nums">
                    {attendance.latitude.toFixed(6)}
                  </p>
                </div>

                <div className="rounded-lg bg-background p-3">
                  <p className="text-xs text-text-secondary">Longitude</p>

                  <p className="mt-1 break-all text-xs font-medium tabular-nums">
                    {attendance.longitude.toFixed(6)}
                  </p>
                </div>
              </div>

              <p className="text-xs text-text-secondary">
                Akurasi lokasi: ±{Math.round(attendance.locationAccuracy)} meter
              </p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
