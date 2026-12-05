import { ClipboardCheck, LoaderCircle } from "lucide-react";

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({
  message = "Loading WorkTrack...",
}: LoadingScreenProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div role="status" className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <ClipboardCheck size={32} />
        </div>

        <h1 className="font-heading text-2xl font-bold">WorkTrack</h1>

        <LoaderCircle size={24} className="animate-spin text-primary" />

        <p className="text-sm text-text-secondary">{message}</p>
      </div>
    </main>
  );
}
