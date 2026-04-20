import { c as createLucideIcon, u as useAppStore, A as useAllMatches, r as reactExports, I as useKillSubmissions, q as query, w as where, d as collection, o as onSnapshot, j as jsxRuntimeExports, J as Crosshair, e as db, f as ue, g as getDocs, K as getDoc, i as doc, n as ref, p as storage, t as uploadBytesResumable, v as getDownloadURL, k as addDoc, s as serverTimestamp } from "./index-CLs_DJRT.js";
import { B as Badge } from "./badge-B_stxGVa.js";
import { B as Button } from "./button-CQrdGFK1.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CQS05Z7E.js";
import { I as Input } from "./input-CiiZSBJS.js";
import { L as Label } from "./label-DCugudpA.js";
import { S as Skeleton } from "./skeleton-BoNTw7sj.js";
import { C as Coins, I as Image } from "./image-BjLfjwE4.js";
import { S as Skull } from "./skull-BAA7Tg3-.js";
import { C as CircleCheck } from "./circle-check-0vE6p8xI.js";
import "./utils-B6JkuNug.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function tsToDate(ts) {
  if (ts && typeof ts.toDate === "function") return ts.toDate();
  return null;
}
function formatDate(d) {
  if (!d) return "—";
  return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}
function statusBadge(status) {
  if (status === "pending")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-600/20 text-yellow-400 border border-yellow-600/40 text-[10px]", children: "PENDING" });
  if (status === "approved")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-600/20 text-green-400 border border-green-600/40 text-[10px]", children: "APPROVED" });
  if (status === "rejected")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-red-600/20 text-red-400 border border-red-600/40 text-[10px]", children: "REJECTED" });
  return null;
}
function SubmitKillsForm({ joinedMatches }) {
  const user = useAppStore((s) => s.user);
  const [selectedMatchId, setSelectedMatchId] = reactExports.useState("");
  const [kills, setKills] = reactExports.useState("");
  const [killsError, setKillsError] = reactExports.useState(null);
  const [screenshot, setScreenshot] = reactExports.useState(null);
  const [screenshotPreview, setScreenshotPreview] = reactExports.useState(
    null
  );
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const selectedMatch = joinedMatches.find((m) => m.id === selectedMatchId);
  const killsNum = Number(kills);
  const perKillRate = (selectedMatch == null ? void 0 : selectedMatch.perKillRate) ?? 0;
  const coinsEarned = killsNum > 0 && perKillRate > 0 ? killsNum * perKillRate : 0;
  function handleFileChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Please select an image file");
      return;
    }
    setScreenshot(file);
    setScreenshotPreview(URL.createObjectURL(file));
  }
  function clearScreenshot() {
    setScreenshot(null);
    setScreenshotPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }
  function validateKills(val) {
    const n = Number(val);
    if (val === "") return null;
    if (!Number.isInteger(n) || n < 1) return "Enter at least 1 kill";
    if (n > 30) return "Maximum 30 kills allowed";
    return null;
  }
  async function handleSubmit(e) {
    var _a;
    e.preventDefault();
    if (!user) return;
    if (!selectedMatchId) {
      ue.error("Select a match");
      return;
    }
    const killsValidErr = validateKills(kills);
    if (!kills || killsValidErr) {
      setKillsError(killsValidErr ?? "Enter kills between 1 and 30");
      return;
    }
    if (killsNum < 1 || killsNum > 30) {
      setKillsError("Enter kills between 1 and 30");
      return;
    }
    if (!screenshot) {
      ue.error("Screenshot proof is required");
      return;
    }
    setSubmitting(true);
    try {
      const dupCheck = await getDocs(
        query(
          collection(db, "kills_submissions"),
          where("userId", "==", user.uid),
          where("matchId", "==", selectedMatchId)
        )
      );
      if (!dupCheck.empty) {
        ue.error("You have already submitted kills for this match");
        setSubmitting(false);
        return;
      }
      const matchDoc = await getDoc(doc(db, "matches", selectedMatchId));
      const matchPerKillRate = ((_a = matchDoc.data()) == null ? void 0 : _a.perKillRate) ?? 0;
      const finalCoinsEarned = killsNum * matchPerKillRate;
      const storageRef = ref(
        storage,
        `kill-proofs/${user.uid}/${Date.now()}_${screenshot.name}`
      );
      const uploadTask = uploadBytesResumable(storageRef, screenshot);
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
      await addDoc(collection(db, "kills_submissions"), {
        userId: user.uid,
        matchId: selectedMatchId,
        kills: killsNum,
        screenshotUrl,
        coinsEarned: finalCoinsEarned,
        status: "pending",
        createdAt: serverTimestamp()
      });
      ue.success("Kills submitted! Admin will review within 24 hours.");
      setSelectedMatchId("");
      setKills("");
      setKillsError(null);
      clearScreenshot();
      setUploadProgress(0);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "elevated-card", "data-ocid": "kills.submit_form", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { size: 16, className: "text-accent" }),
      "Submit Kills"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "kills-match", children: "Select Match *" }),
        joinedMatches.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-muted-foreground bg-secondary rounded-md px-3 py-3 border border-border",
            "data-ocid": "kills.no_matches_state",
            children: "No eligible matches found. Join a live or completed tournament with per-kill earnings."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "kills-match",
            "data-ocid": "kills.match_select",
            value: selectedMatchId,
            onChange: (e) => setSelectedMatchId(e.target.value),
            className: "w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
            required: true,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select a match —" }),
              joinedMatches.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: m.id, children: [
                m.matchName,
                m.perKillRate ? ` (${m.perKillRate} coins/kill)` : " (no kill rate)",
                m.status === "live" ? " 🔴 LIVE" : " ✓ Completed"
              ] }, m.id))
            ]
          }
        )
      ] }),
      selectedMatch && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-accent/20 bg-accent/5 px-3 py-2.5 text-xs flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { size: 13, className: "text-accent shrink-0" }),
        perKillRate > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          "This match pays",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold", children: [
            perKillRate,
            " coins/kill"
          ] }),
          kills && killsNum > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            " ",
            "— you'll earn",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold", children: [
              coinsEarned,
              " coins"
            ] }),
            " ",
            "for ",
            killsNum,
            " kills"
          ] }) : null
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "This match has no per-kill earnings configured" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "kills-count", children: "Number of Kills *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "kills-count",
            type: "number",
            inputMode: "numeric",
            "data-ocid": "kills.kills_input",
            placeholder: "Enter kills (1–30)",
            value: kills,
            min: 1,
            max: 30,
            onChange: (e) => {
              setKills(e.target.value);
              setKillsError(validateKills(e.target.value));
            },
            onBlur: () => setKillsError(validateKills(kills)),
            className: killsError ? "border-destructive" : "",
            disabled: submitting
          }
        ),
        killsError && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "kills.kills_field_error",
            children: killsError
          }
        ),
        kills && killsNum > 0 && perKillRate > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-accent font-semibold", children: [
          "You'll earn: ",
          coinsEarned,
          " coins"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Maximum 30 kills per match" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Kill Proof Screenshot *" }),
        screenshotPreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg overflow-hidden border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: screenshotPreview,
              alt: "Kill proof preview",
              className: "w-full max-h-48 object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: clearScreenshot,
              className: "absolute top-2 right-2 w-7 h-7 rounded-full bg-card/80 border border-border flex items-center justify-center hover:bg-card transition-colors",
              "aria-label": "Remove screenshot",
              "data-ocid": "kills.remove_screenshot_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 bg-card/90 text-xs text-muted-foreground truncate", children: screenshot == null ? void 0 : screenshot.name })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              var _a;
              return (_a = fileInputRef.current) == null ? void 0 : _a.click();
            },
            className: "w-full border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center gap-2 text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors",
            "data-ocid": "kills.upload_button",
            disabled: submitting,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 28, className: "opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Upload Screenshot" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Tap to choose image (required)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: "image/*",
            className: "hidden",
            onChange: handleFileChange,
            disabled: submitting,
            "data-ocid": "kills.screenshot_input"
          }
        )
      ] }),
      submitting && uploadProgress > 0 && uploadProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", "data-ocid": "kills.upload_loading_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Uploading screenshot…" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            uploadProgress,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-secondary rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-accent rounded-full transition-all duration-300",
            style: { width: `${uploadProgress}%` }
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          "data-ocid": "kills.submit_button",
          className: "w-full cta-crimson",
          disabled: submitting || joinedMatches.length === 0,
          children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-t-transparent border-accent-foreground/50 rounded-full animate-spin" }),
            "Submitting…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 14 }),
            "Submit Kills"
          ] })
        }
      )
    ] }) })
  ] });
}
function MySubmissions({
  submissions,
  loading,
  matchMap
}) {
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "kills.submissions_loading_state", children: [1, 2].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-xl" }, k)) });
  }
  if (submissions.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-10 text-center",
        "data-ocid": "kills.submissions_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { size: 36, className: "text-muted-foreground mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-semibold", children: "No submissions yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs mt-1", children: "Submit your kills above to see them here" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "kills.submissions_list", children: submissions.map((sub, i) => {
    const matchName = matchMap.get(sub.matchId) ?? `${sub.matchId.slice(0, 16)}…`;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `rounded-xl border p-3 space-y-2 ${sub.status === "approved" ? "border-green-600/30 bg-green-600/5" : sub.status === "rejected" ? "border-red-600/20 bg-red-600/5 opacity-80" : "border-border bg-card"}`,
        "data-ocid": `kills.submission_item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground truncate font-display", children: matchName }),
                statusBadge(sub.status)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { size: 11, className: "text-accent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: sub.kills }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "kills" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Coins:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `font-bold font-mono ${sub.status === "approved" ? "text-green-400" : "text-accent"}`,
                      children: [
                        "+",
                        sub.coinsEarned
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: formatDate(tsToDate(sub.createdAt)) })
            ] }),
            sub.screenshotUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: sub.screenshotUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "shrink-0",
                "aria-label": "View kill proof screenshot",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: sub.screenshotUrl,
                    alt: "Kill proof",
                    className: "w-14 h-14 object-cover rounded-md border border-border hover:opacity-80 transition-opacity"
                  }
                )
              }
            )
          ] }),
          sub.status === "approved" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-green-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              sub.coinsEarned,
              " coins credited to your wallet"
            ] })
          ] }),
          sub.status === "rejected" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-400", children: "This submission was rejected by the admin." })
        ]
      },
      sub.id
    );
  }) });
}
function KillsPage() {
  const user = useAppStore((s) => s.user);
  const allMatches = useAllMatches();
  const [joinedMatchIds, setJoinedMatchIds] = reactExports.useState([]);
  const { data: submissions, loading: submissionsLoading } = useKillSubmissions(
    (user == null ? void 0 : user.uid) ?? null
  );
  reactExports.useEffect(() => {
    if (!(user == null ? void 0 : user.uid)) return;
    const q = query(
      collection(db, "participants"),
      where("uid", "==", user.uid)
    );
    const unsub = onSnapshot(q, (snap) => {
      setJoinedMatchIds(snap.docs.map((d) => d.data().matchId));
    });
    return unsub;
  }, [user == null ? void 0 : user.uid]);
  function getDisplayStatus(m) {
    var _a, _b;
    if (m.status === "completed") return "completed";
    const matchTime = (_b = (_a = m.matchTime) == null ? void 0 : _a.toDate) == null ? void 0 : _b.call(_a);
    if (matchTime && /* @__PURE__ */ new Date() >= matchTime) return "live";
    return m.status;
  }
  const joinedMatches = allMatches.filter(
    (m) => joinedMatchIds.includes(m.id) && (getDisplayStatus(m) === "live" || getDisplayStatus(m) === "completed") && (m.perKillRate ?? 0) > 0
  );
  const matchMap = new Map(
    allMatches.map((m) => [m.id, m.matchName])
  );
  const totalKillCoins = submissions.filter((s) => s.status === "approved").reduce((sum, s) => sum + s.coinsEarned, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "kills.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 pb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { size: 18, className: "text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground leading-tight", children: "Kill Earnings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Submit your kills to earn coins" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-end gap-0.5 shrink-0",
          "data-ocid": "kills.total_earned_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11px] text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { size: 11 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total earned" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-lg text-accent leading-none", children: totalKillCoins })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-accent/20 bg-accent/5 p-3 text-xs text-muted-foreground flex items-start gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { size: 14, className: "text-accent shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Upload a screenshot of your kill count as proof. Each kill earns you coins based on the match's kill rate.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Admin will review and approve within 24 hours." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SubmitKillsForm, { joinedMatches }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-sm text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { size: 14, className: "text-accent" }),
          "My Submissions"
        ] }),
        submissions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
          submissions.filter((s) => s.status === "approved").length,
          " ",
          "approved"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MySubmissions,
        {
          submissions,
          loading: submissionsLoading,
          matchMap
        }
      )
    ] })
  ] });
}
export {
  KillsPage as default
};
