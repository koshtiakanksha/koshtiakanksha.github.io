import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { RoleId, VisitorMode } from "../data/types";

type Theme = "light" | "dark";

interface PersonalizationState {
  mode: VisitorMode;
  role: RoleId | null;
  /** True until the visitor has made (or skipped) a choice at least once. */
  entryOpen: boolean;
  theme: Theme;
  setMode: (mode: VisitorMode) => void;
  setRole: (role: RoleId | null) => void;
  chooseRecruiter: (role: RoleId) => void;
  chooseCollaborator: () => void;
  exploreEverything: () => void;
  openEntry: () => void;
  closeEntry: () => void;
  resetPersonalization: () => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "ak-portfolio-personalization-v1";
const THEME_KEY = "ak-portfolio-theme-v1";

const PersonalizationContext = createContext<PersonalizationState | null>(null);

interface Persisted {
  mode: VisitorMode;
  role: RoleId | null;
  seen: boolean;
}

function loadPersisted(): Persisted {
  if (typeof window === "undefined") return { mode: null, role: null, seen: false };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { mode: null, role: null, seen: false };
    const parsed = JSON.parse(raw) as Persisted;
    return {
      mode: parsed.mode ?? null,
      role: parsed.role ?? null,
      seen: Boolean(parsed.seen),
    };
  } catch {
    return { mode: null, role: null, seen: false };
  }
}

function loadTheme(): Theme {
  // Dark is the intended default look. We still respect a returning visitor's
  // saved choice, but new visitors (and those without a preference) get dark.
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
  return prefersLight ? "light" : "dark";
}

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(loadPersisted, []);
  const [mode, setModeState] = useState<VisitorMode>(initial.mode);
  const [role, setRoleState] = useState<RoleId | null>(initial.role);
  const [entryOpen, setEntryOpen] = useState<boolean>(!initial.seen);
  const [theme, setTheme] = useState<Theme>(loadTheme);

  // Persist personalization choices.
  useEffect(() => {
    const seen = !entryOpen || mode !== null;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ mode, role, seen } satisfies Persisted),
      );
    } catch {
      /* ignore storage failures (private mode etc.) */
    }
  }, [mode, role, entryOpen]);

  // Apply + persist theme.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // Lock scroll while the entry overlay is open.
  useEffect(() => {
    document.body.classList.toggle("entry-open", entryOpen);
    return () => document.body.classList.remove("entry-open");
  }, [entryOpen]);

  const setMode = useCallback((next: VisitorMode) => setModeState(next), []);
  const setRole = useCallback((next: RoleId | null) => setRoleState(next), []);

  const chooseRecruiter = useCallback((nextRole: RoleId) => {
    setModeState("recruiter");
    setRoleState(nextRole);
    setEntryOpen(false);
  }, []);

  const chooseCollaborator = useCallback(() => {
    setModeState("collaborator");
    setRoleState(null);
    setEntryOpen(false);
  }, []);

  const exploreEverything = useCallback(() => {
    setModeState("everything");
    setRoleState(null);
    setEntryOpen(false);
  }, []);

  const openEntry = useCallback(() => setEntryOpen(true), []);
  const closeEntry = useCallback(() => setEntryOpen(false), []);

  const resetPersonalization = useCallback(() => {
    setModeState(null);
    setRoleState(null);
    setEntryOpen(true);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "light" ? "dark" : "light")),
    [],
  );

  const value = useMemo<PersonalizationState>(
    () => ({
      mode,
      role,
      entryOpen,
      theme,
      setMode,
      setRole,
      chooseRecruiter,
      chooseCollaborator,
      exploreEverything,
      openEntry,
      closeEntry,
      resetPersonalization,
      toggleTheme,
    }),
    [
      mode,
      role,
      entryOpen,
      theme,
      setMode,
      setRole,
      chooseRecruiter,
      chooseCollaborator,
      exploreEverything,
      openEntry,
      closeEntry,
      resetPersonalization,
      toggleTheme,
    ],
  );

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePersonalization() {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) throw new Error("usePersonalization must be used within PersonalizationProvider");
  return ctx;
}
