import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, u as useAppStore, b as useUserData, q as query, m as orderBy, w as where, d as collection, o as onSnapshot, C as Clock, W as Wallet, f as ue, e as db, g as getDocs, n as ref, p as storage, t as uploadBytesResumable, v as getDownloadURL, k as addDoc, s as serverTimestamp } from "./index-CLs_DJRT.js";
import { B as Badge } from "./badge-B_stxGVa.js";
import { B as Button } from "./button-CQrdGFK1.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CQS05Z7E.js";
import { I as Input } from "./input-CiiZSBJS.js";
import { P as Primitive, L as Label } from "./label-DCugudpA.js";
import { c as cn } from "./utils-B6JkuNug.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-B851JUGE.js";
import { m as motion, C as ChevronLeft } from "./proxy-Cvnd80ha.js";
import { C as Coins, I as Image } from "./image-BjLfjwE4.js";
import { P as Plus, C as CircleCheckBig } from "./plus-DLTV31ks.js";
import { L as LoaderCircle, C as Copy } from "./loader-circle-BL6Cmpgs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a;
      const { scope, children, ...context } = props;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
var PROGRESS_NAME = "Progress";
var DEFAULT_MAX = 100;
var [createProgressContext] = createContextScope(PROGRESS_NAME);
var [ProgressProvider, useProgressContext] = createProgressContext(PROGRESS_NAME);
var Progress$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeProgress,
      value: valueProp = null,
      max: maxProp,
      getValueLabel = defaultGetValueLabel,
      ...progressProps
    } = props;
    if ((maxProp || maxProp === 0) && !isValidMaxNumber(maxProp)) {
      console.error(getInvalidMaxError(`${maxProp}`, "Progress"));
    }
    const max = isValidMaxNumber(maxProp) ? maxProp : DEFAULT_MAX;
    if (valueProp !== null && !isValidValueNumber(valueProp, max)) {
      console.error(getInvalidValueError(`${valueProp}`, "Progress"));
    }
    const value = isValidValueNumber(valueProp, max) ? valueProp : null;
    const valueLabel = isNumber(value) ? getValueLabel(value, max) : void 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressProvider, { scope: __scopeProgress, value, max, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "aria-valuemax": max,
        "aria-valuemin": 0,
        "aria-valuenow": isNumber(value) ? value : void 0,
        "aria-valuetext": valueLabel,
        role: "progressbar",
        "data-state": getProgressState(value, max),
        "data-value": value ?? void 0,
        "data-max": max,
        ...progressProps,
        ref: forwardedRef
      }
    ) });
  }
);
Progress$1.displayName = PROGRESS_NAME;
var INDICATOR_NAME = "ProgressIndicator";
var ProgressIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeProgress, ...indicatorProps } = props;
    const context = useProgressContext(INDICATOR_NAME, __scopeProgress);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": getProgressState(context.value, context.max),
        "data-value": context.value ?? void 0,
        "data-max": context.max,
        ...indicatorProps,
        ref: forwardedRef
      }
    );
  }
);
ProgressIndicator.displayName = INDICATOR_NAME;
function defaultGetValueLabel(value, max) {
  return `${Math.round(value / max * 100)}%`;
}
function getProgressState(value, maxValue) {
  return value == null ? "indeterminate" : value === maxValue ? "complete" : "loading";
}
function isNumber(value) {
  return typeof value === "number";
}
function isValidMaxNumber(max) {
  return isNumber(max) && !isNaN(max) && max > 0;
}
function isValidValueNumber(value, max) {
  return isNumber(value) && !isNaN(value) && value <= max && value >= 0;
}
function getInvalidMaxError(propValue, componentName) {
  return `Invalid prop \`max\` of value \`${propValue}\` supplied to \`${componentName}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${DEFAULT_MAX}\`.`;
}
function getInvalidValueError(propValue, componentName) {
  return `Invalid prop \`value\` of value \`${propValue}\` supplied to \`${componentName}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${DEFAULT_MAX} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Root = Progress$1;
var Indicator = ProgressIndicator;
function Progress({
  className,
  value,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "progress",
      className: cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "progress-indicator",
          className: "bg-primary h-full w-full flex-1 transition-all",
          style: { transform: `translateX(-${100 - (value || 0)}%)` }
        }
      )
    }
  );
}
const UPI_ID = "9253625918-3@ybl";
const ACCOUNT_NAME = "Slice Small Finance Bank";
function StatusBadge({ status }) {
  if (status === "approved")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "text-[10px] gap-1 px-1.5 py-0 border-green-500/40 text-green-400",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 8 }),
          " Approved"
        ]
      }
    );
  if (status === "pending")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "text-[10px] gap-1 px-1.5 py-0 border-yellow-500/40 text-yellow-400",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 8 }),
          " Pending"
        ]
      }
    );
  if (status === "expired")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        variant: "outline",
        className: "text-[10px] px-1.5 py-0 border-muted text-muted-foreground",
        children: "Expired"
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: "text-[10px] px-1.5 py-0 border-destructive/40 text-destructive",
      children: "Rejected"
    }
  );
}
function DepositCard({ req, index }) {
  var _a, _b;
  const date = (_b = (_a = req.createdAt) == null ? void 0 : _a.toDate) == null ? void 0 : _b.call(_a);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05 },
      className: "flex flex-col gap-2 p-3 rounded-lg bg-secondary/50 border border-border",
      "data-ocid": `wallet.deposit_request.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold", children: "Deposit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground font-mono", children: [
            "₹",
            req.final_amount
          ] }),
          date && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            }),
            " ",
            date.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          "UTR: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: req.utr })
        ] })
      ]
    }
  );
}
function WithdrawalCard({
  req,
  index
}) {
  var _a, _b;
  const date = (_b = (_a = req.createdAt) == null ? void 0 : _a.toDate) == null ? void 0 : _b.call(_a);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05 },
      className: "flex flex-col gap-2 p-3 rounded-lg bg-secondary/50 border border-border",
      "data-ocid": `wallet.withdrawal_request.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold", children: "Withdrawal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground font-mono", children: [
            "₹",
            req.amount
          ] }),
          date && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            }),
            " ",
            date.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          "UPI: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: req.upi })
        ] })
      ]
    }
  );
}
function WalletPage() {
  const storeUser = useAppStore((s) => s.user);
  const liveUser = useUserData((storeUser == null ? void 0 : storeUser.uid) ?? null);
  const user = liveUser ?? storeUser;
  const coins = (user == null ? void 0 : user.coins) ?? 0;
  const [walletTab, setWalletTab] = reactExports.useState("balance");
  const [depositRequests, setDepositRequests] = reactExports.useState([]);
  const [withdrawalRequests, setWithdrawalRequests] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (!(storeUser == null ? void 0 : storeUser.uid)) return;
    const dq = query(
      collection(db, "deposit_requests"),
      where("userId", "==", storeUser.uid),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(dq, (snap) => {
      setDepositRequests(
        snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      );
    });
  }, [storeUser == null ? void 0 : storeUser.uid]);
  reactExports.useEffect(() => {
    if (!(storeUser == null ? void 0 : storeUser.uid)) return;
    const wq = query(
      collection(db, "withdrawal_requests"),
      where("userId", "==", storeUser.uid),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(wq, (snap) => {
      setWithdrawalRequests(
        snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      );
    });
  }, [storeUser == null ? void 0 : storeUser.uid]);
  const copyUpi = () => navigator.clipboard.writeText(UPI_ID).then(() => ue.success("UPI ID copied!"));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "elevated-card border-accent/30 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border-b border-accent/20 px-5 py-5 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 28, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-1", children: "Wallet Balance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "font-mono font-bold text-4xl text-accent leading-none",
                  "data-ocid": "wallet.balance",
                  children: [
                    coins.toLocaleString(),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg ml-2 text-accent/60", children: "coins" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-2.5 flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11, className: "text-yellow-400 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Coins credited only after admin approval · No auto-approval" })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Tabs,
      {
        value: walletTab,
        onValueChange: setWalletTab,
        "data-ocid": "wallet.tabs",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full grid grid-cols-3 bg-secondary border border-border rounded-lg h-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "balance",
                className: "text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md",
                "data-ocid": "wallet.balance_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 13, className: "mr-1.5" }),
                  " Balance"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "deposit",
                className: "text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md",
                "data-ocid": "wallet.deposit_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1.5" }),
                  " Deposit"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "withdraw",
                className: "text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md",
                "data-ocid": "wallet.withdraw_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { size: 13, className: "mr-1.5" }),
                  " Withdraw"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "balance", className: "mt-3 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "elevated-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display", children: "Deposit Requests" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-4 pb-4 space-y-2", children: depositRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center py-6 gap-2 text-center",
                  "data-ocid": "wallet.deposit_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 28, className: "text-muted-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No Requests Found" })
                  ]
                }
              ) : depositRequests.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DepositCard, { req, index: i + 1 }, req.id ?? i)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "elevated-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-display", children: "Withdrawal Requests" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-4 pb-4 space-y-2", children: withdrawalRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center py-6 gap-2 text-center",
                  "data-ocid": "wallet.withdrawal_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ArrowDownLeft,
                      {
                        size: 28,
                        className: "text-muted-foreground/30"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No Requests Found" })
                  ]
                }
              ) : withdrawalRequests.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WithdrawalCard, { req, index: i + 1 }, req.id ?? i)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "deposit", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DepositTab,
            {
              userId: (storeUser == null ? void 0 : storeUser.uid) ?? "",
              onBack: () => setWalletTab("balance"),
              copyUpi
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "withdraw", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            WithdrawTab,
            {
              userId: (storeUser == null ? void 0 : storeUser.uid) ?? "",
              coins,
              onBack: () => setWalletTab("balance")
            }
          ) })
        ]
      }
    )
  ] });
}
function DepositTab({
  userId,
  onBack,
  copyUpi
}) {
  const [amount, setAmount] = reactExports.useState("");
  const [uniqueCode, setUniqueCode] = reactExports.useState(null);
  const [finalAmount, setFinalAmount] = reactExports.useState(null);
  const [generatingCode, setGeneratingCode] = reactExports.useState(false);
  const generateTimer = reactExports.useRef(null);
  const [utr, setUtr] = reactExports.useState("");
  const [utrError, setUtrError] = reactExports.useState(null);
  const [screenshotFile, setScreenshotFile] = reactExports.useState(null);
  const [screenshotPreview, setScreenshotPreview] = reactExports.useState(
    null
  );
  const [screenshotError, setScreenshotError] = reactExports.useState(null);
  const [uploadProgress, setUploadProgress] = reactExports.useState(null);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [formError, setFormError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (generateTimer.current) clearTimeout(generateTimer.current);
    const n = Number(amount);
    if (!amount || Number.isNaN(n) || n < 10) {
      setUniqueCode(null);
      setFinalAmount(null);
      setGeneratingCode(false);
      return;
    }
    setGeneratingCode(true);
    generateTimer.current = setTimeout(() => {
      const code = Math.floor(Math.random() * 9) + 1;
      setUniqueCode(code);
      setFinalAmount(n + code);
      setGeneratingCode(false);
    }, 700);
    return () => {
      if (generateTimer.current) clearTimeout(generateTimer.current);
    };
  }, [amount]);
  function handleFileChange(e) {
    var _a;
    const file = ((_a = e.target.files) == null ? void 0 : _a[0]) ?? null;
    setScreenshotFile(file);
    setScreenshotError(null);
    if (file) {
      const url = URL.createObjectURL(file);
      setScreenshotPreview(url);
    } else {
      setScreenshotPreview(null);
    }
  }
  function validateUtr(value) {
    if (!value.trim()) return "UTR number is required";
    if (!/^\d{12}$/.test(value.trim())) return "UTR must be exactly 12 digits";
    return null;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setFormError(null);
    const n = Number(amount);
    if (!amount || Number.isNaN(n) || n < 10) {
      setFormError("Please enter a valid amount (minimum ₹10)");
      return;
    }
    if (uniqueCode === null || finalAmount === null) {
      setFormError("Please wait for unique code generation");
      return;
    }
    const utrErr = validateUtr(utr);
    if (utrErr) {
      setUtrError(utrErr);
      return;
    }
    if (!screenshotFile) {
      setScreenshotError("Payment screenshot is required");
      return;
    }
    setSubmitting(true);
    try {
      const pendingQ = query(
        collection(db, "deposit_requests"),
        where("userId", "==", userId),
        where("status", "==", "pending")
      );
      const pendingSnap = await getDocs(pendingQ);
      if (!pendingSnap.empty) {
        setFormError(
          "You already have a pending deposit request. Wait for it to be reviewed."
        );
        setSubmitting(false);
        return;
      }
      const utrQ = query(
        collection(db, "deposit_requests"),
        where("utr", "==", utr.trim())
      );
      const utrSnap = await getDocs(utrQ);
      if (!utrSnap.empty) {
        setUtrError(
          "This UTR has already been used. Each UTR can only be used once."
        );
        setSubmitting(false);
        return;
      }
      const timestamp = Date.now();
      const storageRef = ref(
        storage,
        `screenshots/${userId}/${timestamp}_${screenshotFile.name}`
      );
      const uploadTask = uploadBytesResumable(storageRef, screenshotFile);
      const screenshotUrl = await new Promise((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snap) => {
            const pct = Math.round(
              snap.bytesTransferred / snap.totalBytes * 100
            );
            setUploadProgress(pct);
          },
          reject,
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(url);
          }
        );
      });
      await addDoc(collection(db, "deposit_requests"), {
        userId,
        original_amount: n,
        unique_code: uniqueCode,
        final_amount: finalAmount,
        utr: utr.trim(),
        screenshot_url: screenshotUrl,
        status: "pending",
        createdAt: serverTimestamp()
      });
      ue.success("Deposit request submitted! Awaiting admin review.");
      setAmount("");
      setUtr("");
      setUniqueCode(null);
      setFinalAmount(null);
      setScreenshotFile(null);
      setScreenshotPreview(null);
      setUploadProgress(null);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to submit. Please try again."
      );
    } finally {
      setSubmitting(false);
      setUploadProgress(null);
    }
  }
  const canSubmit = !submitting && !!amount && Number(amount) >= 10 && !!utr && !!screenshotFile && uniqueCode !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "elevated-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "aria-label": "Back to balance",
          "data-ocid": "wallet.deposit_back_button",
          onClick: onBack,
          className: "w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16, className: "text-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "text-accent" }),
        " Deposit via UPI"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest font-bold", children: "Step 1 — Enter Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dep-amount", children: [
              "Amount (₹)",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "min ₹10" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "dep-amount",
                type: "number",
                inputMode: "numeric",
                "data-ocid": "wallet.deposit_amount_input",
                placeholder: "e.g. 500",
                value: amount,
                min: 10,
                onChange: (e) => {
                  setAmount(e.target.value);
                  setFormError(null);
                },
                disabled: submitting
              }
            )
          ] }),
          generatingCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground px-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin" }),
            "Generating unique code…"
          ] }),
          uniqueCode !== null && finalAmount !== null && !generatingCode && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 4 },
              animate: { opacity: 1, y: 0 },
              className: "rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 space-y-1",
              "data-ocid": "wallet.unique_code_display",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Unique code added:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-yellow-400 font-bold", children: [
                    "+",
                    uniqueCode
                  ] }),
                  " ",
                  "(for verification)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold text-foreground", children: [
                  "Your final payment amount:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-mono", children: [
                    "₹",
                    finalAmount
                  ] })
                ] })
              ]
            }
          )
        ] }),
        finalAmount !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest font-bold", children: "Step 2 — Make Payment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gaming-panel rounded-xl p-4 flex flex-col items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden bg-white p-3 border-2 border-accent shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/images/qr-upi.jpg",
                alt: "UPI QR Code — scan to pay",
                style: {
                  width: 220,
                  height: 220,
                  objectFit: "contain",
                  display: "block"
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground tracking-wide", children: "Scan & Pay via UPI" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-accent font-bold text-sm select-all", children: UPI_ID }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: copyUpi,
                    "aria-label": "Copy UPI ID",
                    className: "text-muted-foreground hover:text-accent transition-colors",
                    "data-ocid": "wallet.copy_upi_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ACCOUNT_NAME })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-foreground", children: [
            "Send",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-mono", children: [
              "EXACT amount ₹",
              finalAmount
            ] }),
            " ",
            "to the UPI ID above"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 px-3 py-2.5",
              "data-ocid": "wallet.fraud_warning",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TriangleAlert,
                  {
                    size: 14,
                    className: "text-yellow-400 mt-0.5 shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-yellow-300 font-medium", children: "⚠️ Fake payment will result in account ban" })
              ]
            }
          )
        ] }),
        finalAmount !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest font-bold", children: "Step 3 — Submit Payment Proof" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dep-utr", children: [
              "UTR Number",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "(exactly 12 digits)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "dep-utr",
                type: "text",
                inputMode: "numeric",
                "data-ocid": "wallet.utr_input",
                placeholder: "e.g. 423012345678",
                value: utr,
                maxLength: 12,
                onChange: (e) => {
                  setUtr(e.target.value.replace(/\D/g, "").slice(0, 12));
                  setUtrError(null);
                },
                onBlur: () => setUtrError(validateUtr(utr)),
                disabled: submitting,
                className: utrError ? "border-destructive" : ""
              }
            ),
            utrError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "wallet.utr_field_error",
                children: utrError
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Find the 12-digit UTR in your UPI app under payment details." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dep-screenshot", children: [
              "Payment Screenshot",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "(required)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "dep-screenshot",
                className: `flex flex-col items-center justify-center gap-2 w-full h-24 rounded-lg border-2 border-dashed cursor-pointer transition-colors ${screenshotError ? "border-destructive bg-destructive/5" : "border-border hover:border-accent/50 hover:bg-accent/5"} ${submitting ? "opacity-50 pointer-events-none" : ""}`,
                "data-ocid": "wallet.screenshot_dropzone",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 20, className: "text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: screenshotFile ? screenshotFile.name : "Tap to upload screenshot" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "dep-screenshot",
                      type: "file",
                      accept: "image/*",
                      className: "hidden",
                      onChange: handleFileChange,
                      disabled: submitting,
                      "data-ocid": "wallet.screenshot_upload"
                    }
                  )
                ]
              }
            ),
            screenshotError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "wallet.screenshot_field_error",
                children: screenshotError
              }
            ),
            screenshotPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 },
                className: "relative rounded-lg overflow-hidden border border-border",
                "data-ocid": "wallet.screenshot_preview",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: screenshotPreview,
                    alt: "Payment screenshot preview",
                    className: "w-full max-h-40 object-contain bg-secondary/50"
                  }
                )
              }
            ),
            uploadProgress !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", "data-ocid": "wallet.upload_progress", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Uploading screenshot…" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  uploadProgress,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: uploadProgress, className: "h-1.5" })
            ] })
          ] })
        ] }),
        formError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-2 rounded-lg bg-destructive/10 border border-destructive/30 px-3 py-2.5",
            "data-ocid": "wallet.deposit_form_error",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShieldAlert,
                {
                  size: 14,
                  className: "text-destructive mt-0.5 shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive font-medium", children: formError })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full cta-crimson font-semibold",
            "data-ocid": "wallet.deposit_submit_button",
            disabled: !canSubmit,
            children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-2 animate-spin" }),
              uploadProgress !== null ? `Uploading ${uploadProgress}%…` : "Submitting…"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-2" }),
              "Submit Deposit Request"
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gaming-panel rounded-md px-3 py-2.5 text-xs text-muted-foreground text-center", children: [
        "🔒 Coins credited",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "only after admin approval" }),
        ". Never auto-approved."
      ] })
    ] })
  ] });
}
function WithdrawTab({
  userId,
  coins,
  onBack
}) {
  const [wAmount, setWAmount] = reactExports.useState("");
  const [upiId, setUpiId] = reactExports.useState("");
  const [amtError, setAmtError] = reactExports.useState(null);
  const [upiError, setUpiError] = reactExports.useState(null);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const UPI_REGEX = /^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/;
  const n = Number(wAmount);
  const isInsufficient = wAmount && !Number.isNaN(n) && n >= 10 && n > coins;
  function validate() {
    let ok = true;
    if (!wAmount.trim() || Number.isNaN(n) || n < 10) {
      setAmtError("Minimum withdrawal is ₹10");
      ok = false;
    } else if (n > coins) {
      setAmtError("Insufficient Balance");
      ok = false;
    } else {
      setAmtError(null);
    }
    if (!upiId.trim() || !UPI_REGEX.test(upiId.trim())) {
      setUpiError("Invalid UPI ID (e.g. name@upi)");
      ok = false;
    } else {
      setUpiError(null);
    }
    return ok;
  }
  async function handleWithdraw(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "withdrawal_requests"), {
        userId,
        amount: Math.floor(n),
        upi: upiId.trim(),
        status: "pending",
        createdAt: serverTimestamp()
      });
      ue.success("Withdrawal request submitted! Awaiting admin approval.");
      setWAmount("");
      setUpiId("");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to submit withdrawal"
      );
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "elevated-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "aria-label": "Back to balance",
          "data-ocid": "wallet.withdraw_back_button",
          onClick: onBack,
          className: "w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16, className: "text-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { size: 16, className: "text-accent" }),
        " Withdraw Coins"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 px-4 py-3 rounded-lg bg-secondary/50 border border-border flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Your Balance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-mono font-bold text-accent",
            "data-ocid": "wallet.withdraw_balance",
            children: [
              coins.toLocaleString(),
              " coins"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleWithdraw, className: "space-y-4", noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "w-amount", children: [
            "Amount (₹)",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "min ₹10" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "w-amount",
              type: "number",
              inputMode: "numeric",
              "data-ocid": "wallet.withdraw_amount_input",
              placeholder: "e.g. 200",
              value: wAmount,
              min: 10,
              onChange: (e) => {
                setWAmount(e.target.value);
                setAmtError(null);
              },
              onBlur: () => {
                if (wAmount) {
                  const v = Number(wAmount);
                  if (v < 10) setAmtError("Minimum withdrawal is ₹10");
                  else if (v > coins) setAmtError("Insufficient Balance");
                }
              },
              disabled: submitting,
              className: amtError ? "border-destructive" : ""
            }
          ),
          amtError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "wallet.withdraw_amount_field_error",
              children: amtError
            }
          ),
          isInsufficient && !amtError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "wallet.insufficient_balance_error",
              children: "Insufficient Balance"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "w-upi", children: [
            "Your UPI ID",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "(to receive funds)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "w-upi",
              type: "text",
              "data-ocid": "wallet.upi_input",
              placeholder: "yourname@upi",
              value: upiId,
              onChange: (e) => {
                setUpiId(e.target.value);
                setUpiError(null);
              },
              onBlur: () => {
                if (upiId && !UPI_REGEX.test(upiId))
                  setUpiError("Invalid UPI ID format");
              },
              disabled: submitting,
              className: upiError ? "border-destructive" : ""
            }
          ),
          upiError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "wallet.upi_field_error",
              children: upiError
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 13, className: "text-yellow-400 mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-yellow-300", children: "Note: Coins will be deducted only after admin approval" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "wallet.withdraw_submit_button",
            className: "w-full",
            variant: "outline",
            disabled: submitting || !wAmount || !upiId || Number(wAmount) > coins || Number(wAmount) < 10,
            children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-2 animate-spin" }),
              "Submitting…"
            ] }) : "Request Withdrawal"
          }
        )
      ] })
    ] })
  ] });
}
export {
  WalletPage as default
};
