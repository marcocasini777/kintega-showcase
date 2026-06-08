import { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: ReactNode;
  helper?: ReactNode;
  inverted?: boolean;
};

export function StatCard({
  label,
  value,
  helper,
  inverted = false,
}: StatCardProps) {
  if (inverted) {
    return (
      <div className="rounded-2xl bg-white/5 px-4 py-3">
        <p className="text-xs uppercase tracking-wide text-white/55">{label}</p>
        <p className="mt-1 text-xl font-semibold text-white">{value}</p>
        {helper ? <p className="mt-1 text-xs text-white/60">{helper}</p> : null}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-neutral-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-neutral-950">{value}</p>
      {helper ? <p className="mt-1 text-xs text-neutral-500">{helper}</p> : null}
    </div>
  );
}