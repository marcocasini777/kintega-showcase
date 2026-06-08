import { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  stats?: ReactNode;
  actions?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  stats,
  actions,
}: PageHeroProps) {
  return (
    <section className="overflow-hidden rounded-[34px] border border-neutral-200 bg-neutral-950 text-white shadow-[0_22px_70px_rgba(0,0,0,0.14)]">
      <div className="relative px-5 py-7 sm:px-7 lg:px-8 xl:px-10">
        <div className="pointer-events-none absolute left-[58%] top-[12%] h-44 w-44 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[8%] top-[8%] h-32 w-32 rounded-full bg-white/5 blur-3xl" />

        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            {eyebrow ? (
              <span className="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-200">
                {eyebrow}
              </span>
            ) : null}

            <h1 className="mt-5 text-3xl font-semibold leading-[0.96] tracking-tight sm:text-4xl lg:text-[3.1rem]">
              {title}
            </h1>

            {description ? (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                {description}
              </p>
            ) : null}

            {actions ? (
              <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
            ) : null}
          </div>

          {stats ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[420px]">
              {stats}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}