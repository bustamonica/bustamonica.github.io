import { useState } from 'react';
import { SANDBOX_BENCHMARKS } from '../data/profile';

type MetricMode = 'p50Ms' | 'p99Ms' | 'pssMib';

const MODES: { id: MetricMode; label: string; unit: string; max: number }[] = [
  { id: 'p50Ms', label: 'p50 Latency', unit: 'ms', max: 205 },
  { id: 'p99Ms', label: 'p99 Latency', unit: 'ms', max: 330 },
  { id: 'pssMib', label: 'Peak PSS', unit: 'MiB', max: 44 },
];

export function SandboxWidget() {
  const [mode, setMode] = useState<MetricMode>('p50Ms');
  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div className="mt-6 rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-4 sm:p-5 dark:border-zinc-800/90 dark:bg-zinc-900/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Measured on Linux 6.18 · python_compute.py (c=4)
          </p>
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            Compare runtime latency, memory footprint (PSS), and 12-vector kernel isolation.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
          role="tablist"
          aria-label="Benchmark metric"
        >
          {MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(m.id)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 space-y-3 sm:space-y-2.5">
        {SANDBOX_BENCHMARKS.map((row) => {
          const val = row[mode];
          const pct = Math.max(6, Math.min(100, (val / activeMode.max) * 100));
          const fullIsolation = row.isolatedCount === 12;

          return (
            <div key={row.driver} className="space-y-1.5 sm:grid sm:grid-cols-12 sm:items-center sm:gap-3 sm:space-y-0">
              <div className="flex items-center justify-between gap-2 sm:col-span-4 sm:block">
                <div className="min-w-0">
                  <span
                    className={`font-mono text-xs ${
                      row.highlight
                        ? 'font-medium text-zinc-950 dark:text-zinc-50'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {row.driver}
                  </span>
                  <p className="hidden truncate text-[11px] text-zinc-600 sm:block dark:text-zinc-400">
                    {row.tier}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs sm:hidden">
                  <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
                    {val.toFixed(1)} {activeMode.unit}
                  </span>
                  <span
                    title={`Kernel isolation audit: ${row.isolation}`}
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      fullIsolation
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    }`}
                  >
                    {row.isolation}
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      row.highlight
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : fullIsolation
                          ? 'bg-zinc-700 dark:bg-zinc-400'
                          : 'bg-zinc-400/80 dark:bg-zinc-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="hidden items-center justify-end gap-2 font-mono text-xs sm:col-span-3 sm:flex">
                <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
                  {val.toFixed(1)} {activeMode.unit}
                </span>
                <span
                  title={`Kernel isolation audit: ${row.isolation}`}
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    fullIsolation
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  {row.isolation}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
