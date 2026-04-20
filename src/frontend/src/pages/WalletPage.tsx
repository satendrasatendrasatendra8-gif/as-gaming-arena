import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  AlertTriangle,
  ArrowDownLeft,
  CheckCircle,
  ChevronLeft,
  Clock,
  Coins,
  Copy,
  ImageIcon,
  Loader2,
  Plus,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  addDoc,
  collection,
  db,
  getDocs,
  getDownloadURL,
  onSnapshot,
  orderBy,
  query,
  ref,
  serverTimestamp,
  storage,
  uploadBytesResumable,
  where,
} from "../firebase";
import { useUserData } from "../hooks/useFirestore";
import { useAppStore } from "../store";
import type { DepositRequest, WithdrawalRequest } from "../types";

const UPI_ID = "9253625918-3@ybl";
const ACCOUNT_NAME = "Slice Small Finance Bank";

// ─── Status Badge ─────────────────────────────────────────────────────────────
type AnyStatus = "pending" | "approved" | "rejected" | "expired";

function StatusBadge({ status }: { status: AnyStatus }) {
  if (status === "approved")
    return (
      <Badge
        variant="outline"
        className="text-[10px] gap-1 px-1.5 py-0 border-green-500/40 text-green-400"
      >
        <CheckCircle size={8} /> Approved
      </Badge>
    );
  if (status === "pending")
    return (
      <Badge
        variant="outline"
        className="text-[10px] gap-1 px-1.5 py-0 border-yellow-500/40 text-yellow-400"
      >
        <Clock size={8} /> Pending
      </Badge>
    );
  if (status === "expired")
    return (
      <Badge
        variant="outline"
        className="text-[10px] px-1.5 py-0 border-muted text-muted-foreground"
      >
        Expired
      </Badge>
    );
  return (
    <Badge
      variant="outline"
      className="text-[10px] px-1.5 py-0 border-destructive/40 text-destructive"
    >
      Rejected
    </Badge>
  );
}

// ─── Deposit Request Card ─────────────────────────────────────────────────────
function DepositCard({ req, index }: { req: DepositRequest; index: number }) {
  const date = req.createdAt?.toDate?.();
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex flex-col gap-2 p-3 rounded-lg bg-secondary/50 border border-border"
      data-ocid={`wallet.deposit_request.${index}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
          Deposit
        </span>
        <StatusBadge status={req.status} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-foreground font-mono">
          ₹{req.final_amount}
        </span>
        {date && (
          <span className="text-xs text-muted-foreground">
            {date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
            })}{" "}
            {date.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
      <div className="text-xs text-muted-foreground">
        UTR: <span className="font-mono text-foreground">{req.utr}</span>
      </div>
    </motion.div>
  );
}

// ─── Withdrawal Request Card ──────────────────────────────────────────────────
function WithdrawalCard({
  req,
  index,
}: { req: WithdrawalRequest; index: number }) {
  const date = req.createdAt?.toDate?.();
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex flex-col gap-2 p-3 rounded-lg bg-secondary/50 border border-border"
      data-ocid={`wallet.withdrawal_request.${index}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
          Withdrawal
        </span>
        <StatusBadge status={req.status} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-foreground font-mono">
          ₹{req.amount}
        </span>
        {date && (
          <span className="text-xs text-muted-foreground">
            {date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
            })}{" "}
            {date.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
      <div className="text-xs text-muted-foreground">
        UPI: <span className="font-mono text-foreground">{req.upi}</span>
      </div>
    </motion.div>
  );
}

// ─── Main WalletPage ──────────────────────────────────────────────────────────
export default function WalletPage() {
  const storeUser = useAppStore((s) => s.user);
  const liveUser = useUserData(storeUser?.uid ?? null);
  const user = liveUser ?? storeUser;
  const coins = user?.coins ?? 0;

  const [walletTab, setWalletTab] = useState("balance");

  // ─── Balance tab: real-time requests ────────────────────────────────────────
  const [depositRequests, setDepositRequests] = useState<DepositRequest[]>([]);
  const [withdrawalRequests, setWithdrawalRequests] = useState<
    WithdrawalRequest[]
  >([]);

  useEffect(() => {
    if (!storeUser?.uid) return;
    const dq = query(
      collection(db, "deposit_requests"),
      where("userId", "==", storeUser.uid),
      orderBy("createdAt", "desc"),
    );
    return onSnapshot(dq, (snap) => {
      setDepositRequests(
        snap.docs.map((d) => ({ id: d.id, ...d.data() }) as DepositRequest),
      );
    });
  }, [storeUser?.uid]);

  useEffect(() => {
    if (!storeUser?.uid) return;
    const wq = query(
      collection(db, "withdrawal_requests"),
      where("userId", "==", storeUser.uid),
      orderBy("createdAt", "desc"),
    );
    return onSnapshot(wq, (snap) => {
      setWithdrawalRequests(
        snap.docs.map((d) => ({ id: d.id, ...d.data() }) as WithdrawalRequest),
      );
    });
  }, [storeUser?.uid]);

  const copyUpi = () =>
    navigator.clipboard
      .writeText(UPI_ID)
      .then(() => toast.success("UPI ID copied!"));

  return (
    <div className="space-y-4 pb-6">
      {/* Balance Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Card className="elevated-card border-accent/30 overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-accent/10 border-b border-accent/20 px-5 py-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                <Coins size={28} className="text-accent" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                  Wallet Balance
                </p>
                <p
                  className="font-mono font-bold text-4xl text-accent leading-none"
                  data-ocid="wallet.balance"
                >
                  {coins.toLocaleString()}
                  <span className="text-lg ml-2 text-accent/60">coins</span>
                </p>
              </div>
            </div>
            <div className="px-5 py-2.5 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock size={11} className="text-yellow-400 shrink-0" />
              <span>
                Coins credited only after admin approval · No auto-approval
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs
        value={walletTab}
        onValueChange={setWalletTab}
        data-ocid="wallet.tabs"
      >
        <TabsList className="w-full grid grid-cols-3 bg-secondary border border-border rounded-lg h-10">
          <TabsTrigger
            value="balance"
            className="text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md"
            data-ocid="wallet.balance_tab"
          >
            <Wallet size={13} className="mr-1.5" /> Balance
          </TabsTrigger>
          <TabsTrigger
            value="deposit"
            className="text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md"
            data-ocid="wallet.deposit_tab"
          >
            <Plus size={13} className="mr-1.5" /> Deposit
          </TabsTrigger>
          <TabsTrigger
            value="withdraw"
            className="text-xs font-semibold data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-md"
            data-ocid="wallet.withdraw_tab"
          >
            <ArrowDownLeft size={13} className="mr-1.5" /> Withdraw
          </TabsTrigger>
        </TabsList>

        {/* === BALANCE TAB === */}
        <TabsContent value="balance" className="mt-3 space-y-3">
          <Card className="elevated-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display">
                Deposit Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-2">
              {depositRequests.length === 0 ? (
                <div
                  className="flex flex-col items-center py-6 gap-2 text-center"
                  data-ocid="wallet.deposit_empty_state"
                >
                  <Coins size={28} className="text-muted-foreground/30" />
                  <p className="text-sm text-muted-foreground">
                    No Requests Found
                  </p>
                </div>
              ) : (
                depositRequests.map((req, i) => (
                  <DepositCard key={req.id ?? i} req={req} index={i + 1} />
                ))
              )}
            </CardContent>
          </Card>

          <Card className="elevated-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display">
                Withdrawal Requests
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-2">
              {withdrawalRequests.length === 0 ? (
                <div
                  className="flex flex-col items-center py-6 gap-2 text-center"
                  data-ocid="wallet.withdrawal_empty_state"
                >
                  <ArrowDownLeft
                    size={28}
                    className="text-muted-foreground/30"
                  />
                  <p className="text-sm text-muted-foreground">
                    No Requests Found
                  </p>
                </div>
              ) : (
                withdrawalRequests.map((req, i) => (
                  <WithdrawalCard key={req.id ?? i} req={req} index={i + 1} />
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* === DEPOSIT TAB === */}
        <TabsContent value="deposit" className="mt-3">
          <DepositTab
            userId={storeUser?.uid ?? ""}
            onBack={() => setWalletTab("balance")}
            copyUpi={copyUpi}
          />
        </TabsContent>

        {/* === WITHDRAW TAB === */}
        <TabsContent value="withdraw" className="mt-3">
          <WithdrawTab
            userId={storeUser?.uid ?? ""}
            coins={coins}
            onBack={() => setWalletTab("balance")}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── DEPOSIT TAB ──────────────────────────────────────────────────────────────
function DepositTab({
  userId,
  onBack,
  copyUpi,
}: {
  userId: string;
  onBack: () => void;
  copyUpi: () => void;
}) {
  const [amount, setAmount] = useState("");
  const [uniqueCode, setUniqueCode] = useState<number | null>(null);
  const [finalAmount, setFinalAmount] = useState<number | null>(null);
  const [generatingCode, setGeneratingCode] = useState(false);
  const generateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [utr, setUtr] = useState("");
  const [utrError, setUtrError] = useState<string | null>(null);

  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(
    null,
  );
  const [screenshotError, setScreenshotError] = useState<string | null>(null);

  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Generate unique code when amount changes
  useEffect(() => {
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

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setScreenshotFile(file);
    setScreenshotError(null);
    if (file) {
      const url = URL.createObjectURL(file);
      setScreenshotPreview(url);
    } else {
      setScreenshotPreview(null);
    }
  }

  function validateUtr(value: string): string | null {
    if (!value.trim()) return "UTR number is required";
    if (!/^\d{12}$/.test(value.trim())) return "UTR must be exactly 12 digits";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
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
      // Check for existing pending deposit
      const pendingQ = query(
        collection(db, "deposit_requests"),
        where("userId", "==", userId),
        where("status", "==", "pending"),
      );
      const pendingSnap = await getDocs(pendingQ);
      if (!pendingSnap.empty) {
        setFormError(
          "You already have a pending deposit request. Wait for it to be reviewed.",
        );
        setSubmitting(false);
        return;
      }

      // Check for duplicate UTR
      const utrQ = query(
        collection(db, "deposit_requests"),
        where("utr", "==", utr.trim()),
      );
      const utrSnap = await getDocs(utrQ);
      if (!utrSnap.empty) {
        setUtrError(
          "This UTR has already been used. Each UTR can only be used once.",
        );
        setSubmitting(false);
        return;
      }

      // Upload screenshot
      const timestamp = Date.now();
      const storageRef = ref(
        storage,
        `screenshots/${userId}/${timestamp}_${screenshotFile.name}`,
      );
      const uploadTask = uploadBytesResumable(storageRef, screenshotFile);

      const screenshotUrl = await new Promise<string>((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snap) => {
            const pct = Math.round(
              (snap.bytesTransferred / snap.totalBytes) * 100,
            );
            setUploadProgress(pct);
          },
          reject,
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(url);
          },
        );
      });

      // Save deposit request
      await addDoc(collection(db, "deposit_requests"), {
        userId,
        original_amount: n,
        unique_code: uniqueCode,
        final_amount: finalAmount,
        utr: utr.trim(),
        screenshot_url: screenshotUrl,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      toast.success("Deposit request submitted! Awaiting admin review.");
      // Reset form
      setAmount("");
      setUtr("");
      setUniqueCode(null);
      setFinalAmount(null);
      setScreenshotFile(null);
      setScreenshotPreview(null);
      setUploadProgress(null);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to submit. Please try again.",
      );
    } finally {
      setSubmitting(false);
      setUploadProgress(null);
    }
  }

  const canSubmit =
    !submitting &&
    !!amount &&
    Number(amount) >= 10 &&
    !!utr &&
    !!screenshotFile &&
    uniqueCode !== null;

  return (
    <Card className="elevated-card">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Back to balance"
            data-ocid="wallet.deposit_back_button"
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors"
          >
            <ChevronLeft size={16} className="text-foreground" />
          </button>
          <CardTitle className="text-base font-display flex items-center gap-2">
            <Plus size={16} className="text-accent" /> Deposit via UPI
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* STEP 1 — Amount */}
          <div className="space-y-3">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
              Step 1 — Enter Amount
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="dep-amount">
                Amount (₹){" "}
                <span className="text-xs text-muted-foreground ml-1">
                  min ₹10
                </span>
              </Label>
              <Input
                id="dep-amount"
                type="number"
                inputMode="numeric"
                data-ocid="wallet.deposit_amount_input"
                placeholder="e.g. 500"
                value={amount}
                min={10}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setFormError(null);
                }}
                disabled={submitting}
              />
            </div>

            {/* Unique code display */}
            {generatingCode && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground px-1">
                <Loader2 size={12} className="animate-spin" />
                Generating unique code…
              </div>
            )}
            {uniqueCode !== null && finalAmount !== null && !generatingCode && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 space-y-1"
                data-ocid="wallet.unique_code_display"
              >
                <p className="text-xs text-muted-foreground">
                  Unique code added:{" "}
                  <span className="text-yellow-400 font-bold">
                    +{uniqueCode}
                  </span>{" "}
                  (for verification)
                </p>
                <p className="text-base font-bold text-foreground">
                  Your final payment amount:{" "}
                  <span className="text-accent font-mono">₹{finalAmount}</span>
                </p>
              </motion.div>
            )}
          </div>

          {/* STEP 2 — Payment Instructions */}
          {finalAmount !== null && (
            <div className="space-y-3">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                Step 2 — Make Payment
              </p>

              {/* QR Code */}
              <div className="gaming-panel rounded-xl p-4 flex flex-col items-center gap-3">
                <div className="rounded-2xl overflow-hidden bg-white p-3 border-2 border-accent shadow-lg">
                  <img
                    src="/assets/images/qr-upi.jpg"
                    alt="UPI QR Code — scan to pay"
                    style={{
                      width: 220,
                      height: 220,
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-sm font-bold text-foreground tracking-wide">
                    Scan &amp; Pay via UPI
                  </p>
                  <div className="flex items-center gap-2 justify-center">
                    <p className="font-mono text-accent font-bold text-sm select-all">
                      {UPI_ID}
                    </p>
                    <button
                      type="button"
                      onClick={copyUpi}
                      aria-label="Copy UPI ID"
                      className="text-muted-foreground hover:text-accent transition-colors"
                      data-ocid="wallet.copy_upi_button"
                    >
                      <Copy size={13} />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {ACCOUNT_NAME}
                  </p>
                </div>
              </div>

              {/* Bold instruction */}
              <div className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-center">
                <p className="text-sm font-bold text-foreground">
                  Send{" "}
                  <span className="text-accent font-mono">
                    EXACT amount ₹{finalAmount}
                  </span>{" "}
                  to the UPI ID above
                </p>
              </div>

              {/* Fraud warning */}
              <div
                className="flex items-start gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 px-3 py-2.5"
                data-ocid="wallet.fraud_warning"
              >
                <AlertTriangle
                  size={14}
                  className="text-yellow-400 mt-0.5 shrink-0"
                />
                <p className="text-xs text-yellow-300 font-medium">
                  ⚠️ Fake payment will result in account ban
                </p>
              </div>
            </div>
          )}

          {/* STEP 3 — UTR + Screenshot */}
          {finalAmount !== null && (
            <div className="space-y-4">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                Step 3 — Submit Payment Proof
              </p>

              {/* UTR */}
              <div className="space-y-1.5">
                <Label htmlFor="dep-utr">
                  UTR Number{" "}
                  <span className="text-xs text-muted-foreground ml-1">
                    (exactly 12 digits)
                  </span>
                </Label>
                <Input
                  id="dep-utr"
                  type="text"
                  inputMode="numeric"
                  data-ocid="wallet.utr_input"
                  placeholder="e.g. 423012345678"
                  value={utr}
                  maxLength={12}
                  onChange={(e) => {
                    setUtr(e.target.value.replace(/\D/g, "").slice(0, 12));
                    setUtrError(null);
                  }}
                  onBlur={() => setUtrError(validateUtr(utr))}
                  disabled={submitting}
                  className={utrError ? "border-destructive" : ""}
                />
                {utrError && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="wallet.utr_field_error"
                  >
                    {utrError}
                  </p>
                )}
                <p className="text-[11px] text-muted-foreground">
                  Find the 12-digit UTR in your UPI app under payment details.
                </p>
              </div>

              {/* Screenshot upload */}
              <div className="space-y-2">
                <Label htmlFor="dep-screenshot">
                  Payment Screenshot{" "}
                  <span className="text-xs text-muted-foreground ml-1">
                    (required)
                  </span>
                </Label>
                <label
                  htmlFor="dep-screenshot"
                  className={`flex flex-col items-center justify-center gap-2 w-full h-24 rounded-lg border-2 border-dashed cursor-pointer transition-colors ${
                    screenshotError
                      ? "border-destructive bg-destructive/5"
                      : "border-border hover:border-accent/50 hover:bg-accent/5"
                  } ${submitting ? "opacity-50 pointer-events-none" : ""}`}
                  data-ocid="wallet.screenshot_dropzone"
                >
                  <ImageIcon size={20} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {screenshotFile
                      ? screenshotFile.name
                      : "Tap to upload screenshot"}
                  </span>
                  <input
                    id="dep-screenshot"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={submitting}
                    data-ocid="wallet.screenshot_upload"
                  />
                </label>
                {screenshotError && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="wallet.screenshot_field_error"
                  >
                    {screenshotError}
                  </p>
                )}

                {/* Image preview */}
                {screenshotPreview && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative rounded-lg overflow-hidden border border-border"
                    data-ocid="wallet.screenshot_preview"
                  >
                    <img
                      src={screenshotPreview}
                      alt="Payment screenshot preview"
                      className="w-full max-h-40 object-contain bg-secondary/50"
                    />
                  </motion.div>
                )}

                {/* Upload progress */}
                {uploadProgress !== null && (
                  <div className="space-y-1" data-ocid="wallet.upload_progress">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Uploading screenshot…</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-1.5" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Form-level error */}
          {formError && (
            <div
              className="flex items-start gap-2 rounded-lg bg-destructive/10 border border-destructive/30 px-3 py-2.5"
              data-ocid="wallet.deposit_form_error"
            >
              <ShieldAlert
                size={14}
                className="text-destructive mt-0.5 shrink-0"
              />
              <p className="text-xs text-destructive font-medium">
                {formError}
              </p>
            </div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            className="w-full cta-crimson font-semibold"
            data-ocid="wallet.deposit_submit_button"
            disabled={!canSubmit}
          >
            {submitting ? (
              <>
                <Loader2 size={14} className="mr-2 animate-spin" />
                {uploadProgress !== null
                  ? `Uploading ${uploadProgress}%…`
                  : "Submitting…"}
              </>
            ) : (
              <>
                <Plus size={14} className="mr-2" />
                Submit Deposit Request
              </>
            )}
          </Button>
        </form>

        <div className="gaming-panel rounded-md px-3 py-2.5 text-xs text-muted-foreground text-center">
          🔒 Coins credited{" "}
          <span className="text-foreground font-semibold">
            only after admin approval
          </span>
          . Never auto-approved.
        </div>
      </CardContent>
    </Card>
  );
}

// ─── WITHDRAW TAB ─────────────────────────────────────────────────────────────
function WithdrawTab({
  userId,
  coins,
  onBack,
}: {
  userId: string;
  coins: number;
  onBack: () => void;
}) {
  const [wAmount, setWAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [amtError, setAmtError] = useState<string | null>(null);
  const [upiError, setUpiError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const UPI_REGEX = /^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/;
  const n = Number(wAmount);
  const isInsufficient = wAmount && !Number.isNaN(n) && n >= 10 && n > coins;

  function validate(): boolean {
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

  async function handleWithdraw(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // Save to withdrawal_requests — DO NOT deduct coins here
      await addDoc(collection(db, "withdrawal_requests"), {
        userId,
        amount: Math.floor(n),
        upi: upiId.trim(),
        status: "pending",
        createdAt: serverTimestamp(),
      });
      toast.success("Withdrawal request submitted! Awaiting admin approval.");
      setWAmount("");
      setUpiId("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to submit withdrawal",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="elevated-card">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Back to balance"
            data-ocid="wallet.withdraw_back_button"
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 hover:bg-accent/10 transition-colors"
          >
            <ChevronLeft size={16} className="text-foreground" />
          </button>
          <CardTitle className="text-base font-display flex items-center gap-2">
            <ArrowDownLeft size={16} className="text-accent" /> Withdraw Coins
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent>
        {/* Balance display */}
        <div className="mb-4 px-4 py-3 rounded-lg bg-secondary/50 border border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Your Balance</span>
          <span
            className="font-mono font-bold text-accent"
            data-ocid="wallet.withdraw_balance"
          >
            {coins.toLocaleString()} coins
          </span>
        </div>

        <form onSubmit={handleWithdraw} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="w-amount">
              Amount (₹){" "}
              <span className="text-xs text-muted-foreground ml-1">
                min ₹10
              </span>
            </Label>
            <Input
              id="w-amount"
              type="number"
              inputMode="numeric"
              data-ocid="wallet.withdraw_amount_input"
              placeholder="e.g. 200"
              value={wAmount}
              min={10}
              onChange={(e) => {
                setWAmount(e.target.value);
                setAmtError(null);
              }}
              onBlur={() => {
                if (wAmount) {
                  const v = Number(wAmount);
                  if (v < 10) setAmtError("Minimum withdrawal is ₹10");
                  else if (v > coins) setAmtError("Insufficient Balance");
                }
              }}
              disabled={submitting}
              className={amtError ? "border-destructive" : ""}
            />
            {amtError && (
              <p
                className="text-xs text-destructive"
                data-ocid="wallet.withdraw_amount_field_error"
              >
                {amtError}
              </p>
            )}
            {isInsufficient && !amtError && (
              <p
                className="text-xs text-destructive"
                data-ocid="wallet.insufficient_balance_error"
              >
                Insufficient Balance
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="w-upi">
              Your UPI ID{" "}
              <span className="text-xs text-muted-foreground ml-1">
                (to receive funds)
              </span>
            </Label>
            <Input
              id="w-upi"
              type="text"
              data-ocid="wallet.upi_input"
              placeholder="yourname@upi"
              value={upiId}
              onChange={(e) => {
                setUpiId(e.target.value);
                setUpiError(null);
              }}
              onBlur={() => {
                if (upiId && !UPI_REGEX.test(upiId))
                  setUpiError("Invalid UPI ID format");
              }}
              disabled={submitting}
              className={upiError ? "border-destructive" : ""}
            />
            {upiError && (
              <p
                className="text-xs text-destructive"
                data-ocid="wallet.upi_field_error"
              >
                {upiError}
              </p>
            )}
          </div>

          {/* Note */}
          <div className="flex items-start gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 px-3 py-2.5">
            <Clock size={13} className="text-yellow-400 mt-0.5 shrink-0" />
            <p className="text-xs text-yellow-300">
              Note: Coins will be deducted only after admin approval
            </p>
          </div>

          <Button
            type="submit"
            data-ocid="wallet.withdraw_submit_button"
            className="w-full"
            variant="outline"
            disabled={
              submitting ||
              !wAmount ||
              !upiId ||
              Number(wAmount) > coins ||
              Number(wAmount) < 10
            }
          >
            {submitting ? (
              <>
                <Loader2 size={14} className="mr-2 animate-spin" />
                Submitting…
              </>
            ) : (
              "Request Withdrawal"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
