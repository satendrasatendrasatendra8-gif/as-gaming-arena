import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { Toaster } from "sonner";
import { Layout } from "./components/Layout";
import { useAuth, useAuthListener } from "./hooks/useAuth";
import { useAppStore } from "./store";

const HomePage = lazy(() => import("./pages/HomePage"));
const TournamentsPage = lazy(() => import("./pages/TournamentsPage"));
const WalletPage = lazy(() => import("./pages/WalletPage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const KillsPage = lazy(() => import("./pages/KillsPage"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 10_000 } },
});

function PageLoader() {
  return (
    <div
      className="flex items-center justify-center min-h-[200px]"
      data-ocid="app.loading_state"
    >
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function AppContent() {
  useAuthListener();
  const { user, loading } = useAuth();
  const activeTab = useAppStore((s) => s.activeTab);

  if (loading) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="app.loading_state"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm font-body">
            Loading AS Gaming Arena…
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Suspense fallback={<PageLoader />}>
        <AuthPage />
      </Suspense>
    );
  }

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        {activeTab === "home" && <HomePage />}
        {activeTab === "tournaments" && <TournamentsPage />}
        {activeTab === "kills" && <KillsPage />}
        {activeTab === "wallet" && <WalletPage />}
        {activeTab === "history" && <HistoryPage />}
        {activeTab === "admin" && <AdminPage />}
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "var(--card)",
            border: "1px solid var(--border)",
            color: "var(--foreground)",
          },
        }}
      />
    </QueryClientProvider>
  );
}
