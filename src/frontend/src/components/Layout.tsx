import { Flame, LogOut, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useUserData } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import { TabNav } from "./TabNav";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const storeUser = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const { logout } = useAuth();

  // Live coin balance from Firestore real-time listener
  const liveUser = useUserData(storeUser?.uid ?? null);
  const coins = liveUser?.coins ?? storeUser?.coins ?? 0;

  // Sync live coins into store so other components see latest balance
  useEffect(() => {
    if (liveUser && storeUser && liveUser.coins !== storeUser.coins) {
      setUser({ ...storeUser, coins: liveUser.coins });
    }
  }, [liveUser, storeUser, setUser]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Sticky header ── */}
      <header className="bg-card border-b border-border sticky top-0 z-40 shadow-lg">
        <div className="max-w-screen-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 shrink-0 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center">
              <Flame size={15} className="text-accent" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-display font-bold text-foreground text-sm truncate">
                AS Gaming Arena
              </div>
              <div className="text-muted-foreground text-[10px] truncate">
                Free Fire · BGMI Tournaments
              </div>
            </div>
          </div>

          {/* Wallet balance + logout */}
          {storeUser && (
            <div className="flex items-center gap-2 shrink-0">
              <div
                className="flex items-center gap-1.5 bg-secondary rounded-md px-2.5 py-1.5 border border-border"
                data-ocid="header.wallet_balance"
              >
                <Wallet size={12} className="text-accent" />
                <span className="font-mono text-sm font-bold text-accent">
                  {coins.toLocaleString()}
                </span>
                <span className="text-muted-foreground text-[10px]">coins</span>
              </div>
              <button
                type="button"
                data-ocid="header.logout_button"
                onClick={logout}
                aria-label="Logout"
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1.5 rounded border border-border bg-secondary"
              >
                <LogOut size={13} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ── Page content ── */}
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="max-w-screen-md mx-auto px-4 py-4">{children}</div>
      </main>

      {/* ── Bottom tab nav ── */}
      <TabNav />

      {/* ── Branding footer ── */}
      <footer className="bg-card border-t border-border py-2 pb-24 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
