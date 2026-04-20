import { c as createLucideIcon, H as useAuth, r as reactExports, j as jsxRuntimeExports, S as Shield, f as ue } from "./index-CLs_DJRT.js";
import { B as Button } from "./button-CQrdGFK1.js";
import { I as Input } from "./input-CiiZSBJS.js";
import { L as Label } from "./label-DCugudpA.js";
import { S as Sword } from "./sword-BbidssrU.js";
import "./utils-B6JkuNug.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
  ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
  ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
  ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
  [
    "path",
    {
      d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
      key: "mfqc10"
    }
  ]
];
const Gamepad2 = createLucideIcon("gamepad-2", __iconNode);
function parseFirebaseError(err) {
  const code = err instanceof Error && "code" in err ? err.code : "";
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
function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = reactExports.useState("login");
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  function switchMode(next) {
    setMode(next);
    setError("");
    setName("");
    setEmail("");
    setPassword("");
  }
  async function handleSubmit(e) {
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
        ue.success("Welcome back! 🎮");
      } else {
        await signUp(email.trim(), password, name.trim());
        ue.success("Account created! Welcome to AS Gaming Arena 🔥");
      }
    } catch (err) {
      const msg = parseFirebaseError(err);
      setError(msg);
      ue.error(msg);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col items-center justify-center px-4",
      "data-ocid": "auth.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-64 h-64 bg-accent/3 rounded-full blur-3xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { size: 24, className: "text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gamepad2, { size: 26, className: "text-accent" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 24, className: "text-accent" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-accent tracking-wide uppercase", children: "AS Gaming Arena" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Compete. Earn. Dominate." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "elevated-card rounded-xl p-6", "data-ocid": "auth.dialog", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex rounded-lg bg-secondary border border-border p-1 mb-6",
                "data-ocid": "auth.tab_toggle",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "auth.login_tab",
                      onClick: () => switchMode("login"),
                      className: `flex-1 py-2 text-sm font-semibold rounded-md transition-smooth ${mode === "login" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`,
                      children: "Sign In"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "auth.signup_tab",
                      onClick: () => switchMode("signup"),
                      className: `flex-1 py-2 text-sm font-semibold rounded-md transition-smooth ${mode === "signup" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`,
                      children: "Create Account"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "auth-name",
                    className: "text-foreground text-sm font-medium",
                    children: "Player Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "auth-name",
                    type: "text",
                    "data-ocid": "auth.name_input",
                    placeholder: "Your gaming name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    required: true,
                    autoComplete: "name",
                    className: "bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "auth-email",
                    className: "text-foreground text-sm font-medium",
                    children: "Email"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "auth-email",
                    type: "email",
                    "data-ocid": "auth.email_input",
                    placeholder: "your@email.com",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true,
                    autoComplete: "email",
                    className: "bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "auth-password",
                    className: "text-foreground text-sm font-medium",
                    children: "Password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "auth-password",
                    type: "password",
                    "data-ocid": "auth.password_input",
                    placeholder: mode === "signup" ? "Min 6 characters" : "••••••••",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    required: true,
                    minLength: 6,
                    autoComplete: mode === "login" ? "current-password" : "new-password",
                    className: "bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-ring"
                  }
                )
              ] }),
              error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2 text-sm bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2.5 text-destructive-foreground",
                  "data-ocid": "auth.error_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 mt-0.5", children: "⚠️" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  "data-ocid": "auth.submit_button",
                  disabled: submitting,
                  className: "w-full cta-crimson font-semibold uppercase tracking-wide",
                  children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-accent-foreground/50 border-t-transparent rounded-full animate-spin" }),
                    mode === "login" ? "Signing In…" : "Creating Account…"
                  ] }) : mode === "login" ? "Sign In" : "Create Account"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-4", children: mode === "login" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Don't have an account?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => switchMode("signup"),
                  className: "text-accent font-semibold hover:underline transition-smooth",
                  "data-ocid": "auth.switch_to_signup_link",
                  children: "Create one free"
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Already have an account?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => switchMode("login"),
                  className: "text-accent font-semibold hover:underline transition-smooth",
                  "data-ocid": "auth.switch_to_login_link",
                  children: "Sign in"
                }
              )
            ] }) }),
            mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center mt-3 border-t border-border pt-3", children: [
              "New players start with",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-bold", children: "100 coins" }),
              " free! 🪙"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-6 opacity-70", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            ". Built with love using",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-accent hover:underline",
                children: "caffeine.ai"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  AuthPage as default
};
