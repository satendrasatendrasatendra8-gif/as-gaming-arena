import { Clock, Crosshair, House, Shield, Trophy, Wallet } from "lucide-react";
import type { ComponentType } from "react";
import { useAppStore } from "../store";
import type { TabId } from "../types";

interface TabDef {
  id: TabId;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  adminOnly?: boolean;
}

const BASE_TABS: TabDef[] = [
  { id: "home", label: "Home", icon: House },
  { id: "tournaments", label: "Play", icon: Trophy },
  { id: "kills", label: "Kills", icon: Crosshair },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "history", label: "History", icon: Clock },
  { id: "admin", label: "Admin", icon: Shield, adminOnly: true },
];

export function TabNav() {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const user = useAppStore((s) => s.user);

  const isAdmin = user?.isAdmin === true;
  const tabs = BASE_TABS.filter((t) => !t.adminOnly || isAdmin);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border"
      aria-label="Main navigation"
    >
      <div className="max-w-screen-md mx-auto flex">
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              data-ocid={`tab.${id}`}
              onClick={() => setActiveTab(id)}
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
              className={[
                "flex-1 flex flex-col items-center gap-0.5 py-3 px-1",
                "text-[10px] font-medium transition-smooth",
                "border-t-2 -mt-px",
                isActive
                  ? "text-accent border-accent"
                  : "text-muted-foreground border-transparent hover:text-foreground",
              ].join(" ")}
            >
              <Icon
                size={19}
                className={isActive ? "text-accent" : "text-muted-foreground"}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
