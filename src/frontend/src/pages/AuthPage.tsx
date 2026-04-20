import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Gamepad2, Shield, Sword } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";

type AuthMode = "login" | "signup";

function parseFirebaseError(err: unknown): string {
  const code =
    err instanceof Error && "code" in err ? (err as { code: string }).code : "";
  switch (code) {
    case "auth/user-not-found":
    case "auth/invalid-credential":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/email-already-in-use":
      return "This email is already registered. Please sign in.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again in a few minutes.";
    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";
    default: {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("user-not-found") || msg.includes("invalid-credential"))
        return "Invalid email or password.";
      if (msg.includes("email-already-in-use"))
        return "Email already registered. Please sign in.";
      if (msg.includes("weak-password"))
        return "Password must be at least 6 characters.";
      return "Something went wrong. Please try again.";
    }
  }
}

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError("");
    setName("");
    setEmail("");
    setPassword("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (mode === "signup" && name.trim().length < 2) {
      setError("Please enter your full gaming name.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "login") {
        await signIn(email.trim(), password);
        toast.success("Welcome back! 🎮");
      } else {
        await signUp(email.trim(), password, name.trim());
        toast.success("Account created! Welcome to AS Gaming Arena 🔥");
      }
    } catch (err: unknown) {
      const msg = parseFirebaseError(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center justify-center px-4"
      data-ocid="auth.page"
    >
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Logo / branding */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-lg">
              <Sword size={24} className="text-accent" />
            </div>
            <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center shadow-lg">
              <Gamepad2 size={26} className="text-accent" />
            </div>
            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-lg">
              <Shield size={24} className="text-accent" />
            </div>
          </div>
          <h1 className="font-display font-bold text-2xl text-accent tracking-wide uppercase">
            AS Gaming Arena
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Compete. Earn. Dominate.
          </p>
        </div>

        {/* Auth card */}
        <div className="elevated-card rounded-xl p-6" data-ocid="auth.dialog">
          {/* Mode toggle tabs */}
          <div
            className="flex rounded-lg bg-secondary border border-border p-1 mb-6"
            data-ocid="auth.tab_toggle"
          >
            <button
              type="button"
              data-ocid="auth.login_tab"
              onClick={() => switchMode("login")}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-smooth ${
                mode === "login"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              data-ocid="auth.signup_tab"
              onClick={() => switchMode("signup")}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-smooth ${
                mode === "signup"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name field — signup only */}
            {mode === "signup" && (
              <div className="space-y-1.5">
                <Label
                  htmlFor="auth-name"
                  className="text-foreground text-sm font-medium"
                >
                  Player Name
                </Label>
                <Input
                  id="auth-name"
                  type="text"
                  data-ocid="auth.name_input"
                  placeholder="Your gaming name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label
                htmlFor="auth-email"
                className="text-foreground text-sm font-medium"
              >
                Email
              </Label>
              <Input
                id="auth-email"
                type="email"
                data-ocid="auth.email_input"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="auth-password"
                className="text-foreground text-sm font-medium"
              >
                Password
              </Label>
              <Input
                id="auth-password"
                type="password"
                data-ocid="auth.password_input"
                placeholder={
                  mode === "signup" ? "Min 6 characters" : "••••••••"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
              />
            </div>

            {/* Error display */}
            {error && (
              <div
                className="flex items-start gap-2 text-sm bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2.5 text-destructive-foreground"
                data-ocid="auth.error_state"
              >
                <span className="shrink-0 mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              data-ocid="auth.submit_button"
              disabled={submitting}
              className="w-full cta-crimson font-semibold uppercase tracking-wide"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-accent-foreground/50 border-t-transparent rounded-full animate-spin" />
                  {mode === "login" ? "Signing In…" : "Creating Account…"}
                </span>
              ) : mode === "login" ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          {/* Switch mode link */}
          <p className="text-center text-xs text-muted-foreground mt-4">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="text-accent font-semibold hover:underline transition-smooth"
                  data-ocid="auth.switch_to_signup_link"
                >
                  Create one free
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="text-accent font-semibold hover:underline transition-smooth"
                  data-ocid="auth.switch_to_login_link"
                >
                  Sign in
                </button>
              </>
            )}
          </p>

          {mode === "signup" && (
            <p className="text-xs text-muted-foreground text-center mt-3 border-t border-border pt-3">
              New players start with{" "}
              <span className="text-accent font-bold">100 coins</span> free! 🪙
            </p>
          )}
        </div>

        {/* Branding footer */}
        <p className="text-center text-xs text-muted-foreground mt-6 opacity-70">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
