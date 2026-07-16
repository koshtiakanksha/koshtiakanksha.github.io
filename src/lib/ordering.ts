import type { Project, RoleId, SkillGroup } from "../content/types";
import { roleViewMap } from "../content/roles";

// Stable re-ordering: items relevant to the active role float to the top while
// everything else keeps its original order below. Nothing is ever hidden.
export function orderProjectsByRole(
  projects: Project[],
  role: RoleId | null,
): Project[] {
  if (!role) return projects;
  const priority = roleViewMap[role]?.priorityProjects ?? [];
  const rank = (p: Project) => {
    const idx = priority.indexOf(p.id);
    if (idx !== -1) return idx;
    if (p.roles.includes(role)) return priority.length + 1;
    return priority.length + 100;
  };
  return [...projects].sort((a, b) => rank(a) - rank(b));
}

export function orderSkillsByRole(
  groups: SkillGroup[],
  role: RoleId | null,
): SkillGroup[] {
  if (!role) return groups;
  const priority = roleViewMap[role]?.prioritySkills ?? [];
  const rank = (g: SkillGroup) => {
    const idx = priority.indexOf(g.category);
    if (idx !== -1) return idx;
    if (g.roles.includes(role)) return priority.length + 1;
    return priority.length + 100;
  };
  return [...groups].sort((a, b) => rank(a) - rank(b));
}

export function isRolePriorityProject(id: string, role: RoleId | null): boolean {
  if (!role) return false;
  return (roleViewMap[role]?.priorityProjects ?? []).slice(0, 3).includes(id);
}
