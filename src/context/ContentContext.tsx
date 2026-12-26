"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  PortfolioContent,
  mergePortfolioContent,
} from "@/lib/cms-types";
import { useApp } from "@/context/AppContext";

export const CMS_STORAGE_KEY = "portfolio_cms_v2";

interface SaveResult {
  ok: boolean;
  persisted: "disk" | "client-only";
  error?: string;
}

interface ContentContextType {
  content: PortfolioContent;
  isLoaded: boolean;
  updateContent: (updater: (prev: PortfolioContent) => PortfolioContent) => void;
  saveContent: (nextContent?: PortfolioContent) => Promise<SaveResult>;
  resetContent: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType>({
  content: DEFAULT_PORTFOLIO_CONTENT,
  isLoaded: false,
  updateContent: () => {},
  saveContent: async () => ({ ok: true, persisted: "client-only" }),
  resetContent: async () => {},
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useApp();
  const [content, setContent] = useState<PortfolioContent>(
    DEFAULT_PORTFOLIO_CONTENT
  );
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded && content.defaultTheme) {
      setTheme(content.defaultTheme);
    }
  }, [isLoaded, content.defaultTheme, setTheme]);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      let hasLocal = false;
      try {
        const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
          if (active) {
            setContent(mergePortfolioContent(parsed));
            hasLocal = true;
          }
        }
      } catch {
        // Ignore malformed localStorage
      }

      try {
        const res = await fetch("/api/admin/content", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            ok?: boolean;
            source?: "disk" | "default";
            content?: Partial<PortfolioContent>;
          };
          if (active && data.content && (!hasLocal || data.source === "disk")) {
            const merged = mergePortfolioContent(data.content);
            setContent(merged);
            if (data.source === "disk" && !hasLocal) {
              try {
                window.localStorage.setItem(
                  CMS_STORAGE_KEY,
                  JSON.stringify(merged)
                );
              } catch {
                // Ignore storage quota errors
              }
            }
          }
        }
      } catch {
        // Offline or network error: keep localStorage/defaults
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    }

    hydrate();

    const onStorage = (e: StorageEvent) => {
      if (e.key !== CMS_STORAGE_KEY) return;
      if (!e.newValue) {
        setContent(DEFAULT_PORTFOLIO_CONTENT);
        return;
      }
      try {
        const parsed = JSON.parse(e.newValue) as Partial<PortfolioContent>;
        setContent(mergePortfolioContent(parsed));
      } catch {
        // Ignore
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      active = false;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const updateContent = useCallback(
    (updater: (prev: PortfolioContent) => PortfolioContent) => {
      setContent((prev) => updater(prev));
    },
    []
  );

  const saveContent = useCallback(
    async (nextContent?: PortfolioContent): Promise<SaveResult> => {
      const target = mergePortfolioContent(nextContent ?? content);
      setContent(target);

      try {
        window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(target));
      } catch {
        // Ignore storage errors
      }

      try {
        const res = await fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(target),
        });
        if (res.status === 401) {
          return {
            ok: false,
            persisted: "client-only",
            error: "Session locked — please unlock /admin with your passkey to save.",
          };
        }
        if (res.ok) {
          const data = (await res.json()) as {
            ok?: boolean;
            persisted?: "disk" | "client-only";
          };
          return {
            ok: Boolean(data.ok ?? true),
            persisted: data.persisted ?? "client-only",
          };
        }
      } catch {
        // Fallback to client-only persistence
      }

      return { ok: true, persisted: "client-only" };
    },
    [content]
  );

  const resetContent = useCallback(async () => {
    setContent(DEFAULT_PORTFOLIO_CONTENT);
    try {
      window.localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // Ignore
    }
    try {
      await fetch("/api/admin/content", { method: "DELETE" });
    } catch {
      // Ignore
    }
  }, []);

  return (
    <ContentContext.Provider
      value={{
        content,
        isLoaded,
        updateContent,
        saveContent,
        resetContent,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
