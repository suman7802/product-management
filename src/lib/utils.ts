import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn — safely merge class names with Tailwind conflict resolution
 *
 * @example
 * cn("px-2", isActive && "bg-blue-500", "px-4")
 * // => "bg-blue-500 px-4"
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
