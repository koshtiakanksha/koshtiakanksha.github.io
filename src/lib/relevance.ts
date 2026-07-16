import type { RoleId } from "../data/types";

interface HasFocus {
  focus: RoleId[];
  featured?: boolean;
}

/** Returns true when an item is relevant to the active recruiter role. */
export function isRelevant<T extends HasFocus>(item: T, role: RoleId | null): boolean {
  if (!role) return false;
  return item.focus.includes(role);
}

/**
 * Stable sort that floats role-relevant items to the top without dropping
 * anything — the single content source is only re-ordered, never duplicated.
 */
export function prioritize<T extends HasFocus>(items: T[], role: RoleId | null): T[] {
  if (!role) return items;
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const ra = isRelevant(a.item, role) ? 0 : 1;
      const rb = isRelevant(b.item, role) ? 0 : 1;
      if (ra !== rb) return ra - rb;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}
