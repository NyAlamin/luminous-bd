import { clsx, type ClassValue } from "clsx";

// Joins class names and drops any falsy ones. Used everywhere
// a component has conditional styling like active or hover states.
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}