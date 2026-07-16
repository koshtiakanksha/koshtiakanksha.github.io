import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PersonaId, RoleId } from "../content/types";

interface ViewState {
  /** Whether the entry / personalization overlay is open. */
  entryOpen: boolean;
  /** Whether the visitor has made (or skipped) a choice before. */
  hasChosen: boolean;
  persona: PersonaId | null;
  role: RoleId | null;
  theme: "dark" | "light";
  openEntry: () => void;
  closeEntry: () => void;
  choose: (persona: PersonaId, role?: RoleId | null) => void;
  reset: () => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "ak-portfolio-view-v1";

const ViewContext = createContext<ViewState | null>(null);

interface Stored {
  hasChosen: boolean;
  persona: PersonaId | null;
  role: RoleId | null;
  theme: "dark" | "light";
}

const VALID_ROLES: RoleId[] = [
  "data-scientist",
  "ml-ai-engineer",
  "nlp-llm-engineer",
  "ai-product-engineer",
  "data-analytics",
  "tech-consulting",
];

// Optional shareable deep links, e.g. ?view=recruiter&role=nlp-llm-engineer,
// ?view=technical, or ?view=all. Lets recruiters land straight in a lens.
function readQuery(): Stored | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view");
  if (!view) return null;
  if (view === "technical") {
    return { hasChosen: true, persona: "technical", role: null, theme: "dark" };
  }
  if (view === "all" || view === "everything") {
    return { hasChosen: true, persona: "everything", role: null, theme: "dark" };
  }
  if (view === "recruiter") {
    const role = params.get("role") as RoleId | null;
    return {
      hasChosen: true,
      persona: "recruiter",
      role: role && VALID_ROLES.includes(role) ? role : null,
      theme: "dark",
    };
  }
  return null;
}

function readStore(): Stored {
  if (typeof window === "undefined") {
    return { hasChosen: false, persona: null, role: null, theme: "dark" };
  }
  const fromQuery = readQuery();
  let base: Stored = { hasChosen: false, persona: null, role: null, theme: "dark" };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) base = { theme: "dark", ...JSON.parse(raw) } as Stored;
  } catch {
    /* ignore */
  }
  // Query params override stored persona/role but preserve theme preference.
  if (fromQuery) return { ...fromQuery, theme: base.theme };
  return base;
}

export function ViewProvider({ children }: { children: ReactNode }) {
  const initial = readStore();
  const [hasChosen, setHasChosen] = useState(initial.hasChosen);
  const [persona, setPersona] = useState<PersonaId | null>(initial.persona);
  const [role, setRole] = useState<RoleId | null>(initial.role);
  const [theme, setTheme] = useState<"dark" | "light">(initial.theme);
  // Show the entry overlay only for first-time visitors.
  const [entryOpen, setEntryOpen] = useState(!initial.hasChosen);

  const persist = useCallback(
    (next: Partial<Stored>) => {
      const value: Stored = {
        hasChosen,
        persona,
        role,
        theme,
        ...next,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      } catch {
        /* ignore */
      }
    },
    [hasChosen, persona, role, theme],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const choose = useCallback(
    (nextPersona: PersonaId, nextRole: RoleId | null = null) => {
      setPersona(nextPersona);
      setRole(nextRole);
      setHasChosen(true);
      setEntryOpen(false);
      persist({ persona: nextPersona, role: nextRole, hasChosen: true });
    },
    [persist],
  );

  const openEntry = useCallback(() => setEntryOpen(true), []);
  const closeEntry = useCallback(() => {
    setHasChosen(true);
    setEntryOpen(false);
    persist({ hasChosen: true });
  }, [persist]);

  const reset = useCallback(() => {
    setPersona(null);
    setRole(null);
    setEntryOpen(true);
    persist({ persona: null, role: null });
  }, [persist]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      persist({ theme: next });
      return next;
    });
  }, [persist]);

  const value = useMemo<ViewState>(
    () => ({
      entryOpen,
      hasChosen,
      persona,
      role,
      theme,
      openEntry,
      closeEntry,
      choose,
      reset,
      toggleTheme,
    }),
    [entryOpen, hasChosen, persona, role, theme, openEntry, closeEntry, choose, reset, toggleTheme],
  );

  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useView() {
  const ctx = useContext(ViewContext);
  if (!ctx) throw new Error("useView must be used within ViewProvider");
  return ctx;
}
