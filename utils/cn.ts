import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Satu-satunya cara menggabung className di project ini.
 * Menerima string / array / objek kondisional, lalu me-resolve konflik utility
 * Tailwind — kelas yang ditulis belakangan menang.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
