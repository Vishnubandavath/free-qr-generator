import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Helper constants for consistent form styling
export const inputClass = "w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 hover:border-indigo-300 transition-all min-h-[44px] shadow-sm";

export const labelClass = "mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wide";

export const errorClass = "mt-1.5 text-xs font-semibold text-pink-600";
