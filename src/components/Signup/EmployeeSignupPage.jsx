import React, { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { FaInfoCircle } from "react-icons/fa";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  User,
  Smartphone,
  Puzzle,
  Loader2,
  AlertCircle,
  Briefcase,
  ShieldCheck,
  QrCode,
  Users,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { API_BASE_URL } from "../../apiConfig";

const API_BASE = `${API_BASE_URL}/api`;

const formVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

function SaasInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  Icon,
  ToggleIcon,
  onToggle,
  disabled,
}) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={`emp-${name}`}
        className="text-xs font-semibold text-slate-700"
      >
        {label}
      </label>
      <div
        className={`flex items-center w-full h-11 px-3.5 bg-white border rounded-md transition focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-600/10 ${
          disabled
            ? "border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        {Icon && (
          <Icon
            className="flex-shrink-0 mr-2.5 text-slate-400 h-4 w-4"
            aria-hidden="true"
          />
        )}
        <input
          id={`emp-${name}`}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          disabled={disabled}
          className="w-full text-sm font-medium text-slate-900 bg-transparent outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          required
        />
        {ToggleIcon && (
          <button
            type="button"
            onClick={onToggle}
            disabled={disabled}
            aria-label={`Toggle ${label} visibility`}
            className="flex-shrink-0 ml-2 inline-flex items-center justify-center w-7 h-7 rounded text-slate-400 hover:text-violet-700 hover:bg-slate-100 transition cursor-pointer disabled:opacity-50"
          >
            <ToggleIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

function PhoneInputField({ label, value, onChange, disabled }) {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  const handleChange = (e) => {
    let input = e.target.value.replace(/\D/g, "");
    if (input.length > 10) input = input.slice(0, 10);
    if (input && input.length !== 10) {
      setError(t("employeeSignup.error.phone10Digits"));
    } else {
      setError("");
    }
    onChange(input);
  };

  return (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label
        htmlFor="emp-phone"
        className="text-xs font-semibold text-slate-700"
      >
        {label}
      </label>
      <div
        className={`flex items-center w-full h-11 px-3.5 bg-white border rounded-md transition focus-within:ring-4 ${
          error
            ? "border-rose-300 focus-within:border-rose-500 focus-within:ring-rose-500/10"
            : "border-slate-200 hover:border-slate-300 focus-within:border-violet-600 focus-within:ring-violet-600/10"
        } ${disabled ? "bg-slate-50 cursor-not-allowed" : ""}`}
      >
        <Smartphone
          className="flex-shrink-0 mr-2.5 text-slate-400 h-4 w-4"
          aria-hidden="true"
        />
        <input
          id="emp-phone"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="0000000000"
          maxLength={10}
          inputMode="numeric"
          disabled={disabled}
          className="w-full text-sm font-medium text-slate-900 bg-transparent outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
          required
        />
      </div>
      {error && (
        <p className="text-xs font-medium text-rose-600 mt-0.5">{error}</p>
      )}
      {value.length === 10 && !error && (
        <p className="text-xs font-medium text-violet-700 mt-0.5">
          {t("employeeSignup.validPhone")}
        </p>
      )}
    </div>
  );
}

export default function EmployeeSignupPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    captchaInput: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [captchaText, setCaptchaText] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!token) {
      setError(t("employeeSignup.error.invalidLink"));
      return;
    }
    generateCaptcha();
  }, [token, t]);

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let text = "";
    for (let i = 0; i < 5; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, 100, 42);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, 100, 42);

      ctx.font = "bold 20px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = "#0f172a";
      ctx.save();
      ctx.translate(14, 27);
      ctx.fillText(text, 0, 0);
      ctx.restore();

      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * 100, Math.random() * 42);
        ctx.lineTo(Math.random() * 100, Math.random() * 42);
        ctx.stroke();
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    setError("");
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError(t("employeeSignup.error.fillNames"));
      return;
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length !== 10) {
      setError(t("employeeSignup.error.phone10Digits"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError(t("employeeSignup.error.invalidEmail"));
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError(t("employeeSignup.error.passwordMismatch"));
      return;
    }
    if (!formData.password.trim()) {
      setError(t("password required"));
      return;
    }
    if (formData.captchaInput.trim().toUpperCase() !== captchaText.toUpperCase()) {
      setError(t("employeeSignup.error.invalidCaptcha"));
      generateCaptcha();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        token,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      };

      const res = await fetch(`${API_BASE}/employee/signup`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data = null;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }

      if (!res.ok) {
        const msg = data?.message || t("employeeSignup.error.signupFailed");
        throw new Error(msg);
      }

      setSuccess(true);
      if (audioRef.current) audioRef.current.play();
      setTimeout(() => navigate("/signin"), 7000);
    } catch (err) {
      setError(err.message || t("employeeSignup.error.networkError"));
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50/80 flex items-center justify-center px-4 py-12">
        <div className="bg-white border border-slate-200/90 rounded-lg p-8 text-center max-w-sm w-full shadow-sm">
          <div className="w-12 h-12 rounded bg-rose-50 flex items-center justify-center mb-4 mx-auto border border-rose-200/80">
            <AlertCircle className="w-6 h-6 text-rose-600" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-bold text-slate-900 tracking-tight mb-1">
            {t("employeeSignup.invalidLinkTitle")}
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed mb-6">
            {t("employeeSignup.invalidLinkMessage")}
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full inline-flex items-center justify-center px-4 py-2 bg-violet-700 hover:bg-violet-800 text-white font-semibold text-xs rounded-full transition shadow-xs cursor-pointer"
          >
            {t("employeeSignup.goHome")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 antialiased flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 relative overflow-hidden">
      {success && <Confetti recycle={false} numberOfPieces={300} />}

      {/* Subtle Violet Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-violet-600/10 blur-3xl"
      />

      <motion.div
        variants={formVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl bg-white rounded-lg border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10"
      >
        {/* Left Role Context Sidebar (Violet SaaS Accent) */}
        <aside className="hidden lg:col-span-4 lg:flex bg-slate-950 p-7 sm:p-8 text-white flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                <Briefcase className="w-3 h-3" aria-hidden="true" />
                {t("employeeSignup.roleBadge", { defaultValue: "Employee Invite" })}
              </span>

              <h2 className="mt-4 text-lg font-bold tracking-tight text-white">
                {t("employeeSignup.panelTitle", {
                  defaultValue: "Activate your staff workspace",
                })}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t("employeeSignup.panelSubtitle", {
                  defaultValue:
                    "Complete your profile using your invitation to assist loyalty members at checkout.",
                })}
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.035] p-3">
                <Users
                  className="w-4 h-4 text-violet-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-white">
                    {t("employeeSignup.perks.lookupTitle", {
                      defaultValue: "Customer Lookup",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {t("employeeSignup.perks.lookupDesc", {
                      defaultValue: "Find member accounts and view visit history quickly.",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.035] p-3">
                <QrCode
                  className="w-4 h-4 text-violet-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-white">
                    {t("employeeSignup.perks.qrTitle", {
                      defaultValue: "Store & Shop Visibility",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {t("employeeSignup.perks.qrDesc", {
                      defaultValue: "Check shop status and stay aligned with your store team.",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 border-t border-white/10 pt-4 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck
              className="w-4 h-4 text-violet-400 shrink-0"
              aria-hidden="true"
            />
            <span>
              {t("employeeSignup.securityNote", {
                defaultValue: "Invite-verified employee onboarding",
              })}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-violet-600/20 blur-3xl"
          />
        </aside>

        {/* Right Onboarding Form */}
        <div className="lg:col-span-8 p-6 sm:p-9 bg-white">
          <div className="mb-6 border-b border-slate-100 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
              {t("employeeSignup.eyebrow", { defaultValue: "Staff onboarding" })}
            </p>
            <h1 className="mt-1 text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
              {t("employeeSignup.title")}
            </h1>
          </div>

          {error && (
            <div
              role="alert"
              className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-2.5 rounded-md text-xs font-semibold flex items-center gap-2.5 mb-6"
            >
              <AlertCircle
                size={16}
                className="text-rose-600 shrink-0"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SaasInput
                label={t("employeeSignup.firstName")}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                Icon={User}
                disabled={loading}
              />

              <SaasInput
                label={t("employeeSignup.lastName")}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                Icon={User}
                disabled={loading}
              />
            </div>

            <PhoneInputField
              label={t("employeeSignup.phoneNumber")}
              value={formData.phone}
              onChange={handlePhoneChange}
              disabled={loading}
            />

            <div className="flex flex-col gap-1.5 relative w-full">
              <label
                htmlFor="emp-email"
                className="text-xs font-semibold text-slate-700 flex items-center gap-2"
              >
                <span>{t("employeeSignup.email")}</span>
                <div className="relative group cursor-pointer inline-flex">
                  <FaInfoCircle className="text-slate-400 w-3.5 h-3.5 hover:text-violet-700 transition" />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-60 text-[11px] font-medium text-white bg-slate-900 px-3 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-50">
                    <p>{t("employeeSignup.emailTooltip.line1")}</p>
                    <p className="mt-0.5 text-slate-300">
                      {t("employeeSignup.emailTooltip.line2")}
                    </p>
                  </div>
                </div>
              </label>

              <div
                className={`flex items-center w-full h-11 px-3.5 bg-white border rounded-md transition focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-600/10 ${
                  loading
                    ? "border-slate-200 bg-slate-50 cursor-not-allowed"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <Mail
                  className="flex-shrink-0 mr-2.5 text-slate-400 h-4 w-4"
                  aria-hidden="true"
                />
                <input
                  id="emp-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="identity@business.com"
                  disabled={loading}
                  className="w-full text-sm font-medium text-slate-900 bg-transparent outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SaasInput
                label={t("employeeSignup.password")}
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                Icon={Lock}
                ToggleIcon={showPassword ? EyeOff : Eye}
                onToggle={() => setShowPassword(!showPassword)}
                disabled={loading}
              />

              <SaasInput
                label={t("employeeSignup.confirmPassword")}
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleChange}
                Icon={Lock}
                ToggleIcon={showConfirmPassword ? EyeOff : Eye}
                onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              />
            </div>

            {/* CAPTCHA Verification Box */}
            <div className="p-3.5 bg-slate-50/80 border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-end gap-3.5">
              <div className="flex-1">
                <SaasInput
                  label={t("employeeSignup.enterCaptcha")}
                  name="captchaInput"
                  value={formData.captchaInput}
                  onChange={handleChange}
                  Icon={Puzzle}
                  disabled={loading}
                />
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-28 h-11 border border-slate-200 bg-white rounded-md overflow-hidden flex items-center justify-center select-none">
                  <canvas
                    ref={canvasRef}
                    width={100}
                    height={42}
                    aria-label="CAPTCHA verification code"
                    className="w-full h-full"
                  />
                </div>

                <button
                  type="button"
                  onClick={generateCaptcha}
                  disabled={loading}
                  aria-label={t("employeeSignup.refreshCaptcha", {
                    defaultValue: "Refresh CAPTCHA",
                  })}
                  className="w-10 h-10 border border-slate-200 bg-white rounded flex items-center justify-center text-slate-500 hover:text-violet-700 hover:border-violet-300 hover:bg-violet-50/60 transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full h-9 inline-flex items-center justify-center gap-2 px-5 font-semibold text-xs text-white rounded-full transition focus:outline-none focus:ring-4 ${
                  loading
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-violet-700 hover:bg-violet-800 active:bg-violet-900 focus:ring-violet-600/20 shadow-xs cursor-pointer"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-4 w-4" aria-hidden="true" />
                    <span>{t("employeeSignup.creatingAccount")}</span>
                  </>
                ) : (
                  <span>{t("employeeSignup.completeSignup")}</span>
                )}
              </button>
            </div>
          </form>

          {/* Footer Sign-In Link */}
          <div className="text-center mt-6 pt-5 border-t border-slate-100 text-xs font-medium">
            <span className="text-slate-500">
              {t("employeeSignup.alreadyHaveAccount")}{" "}
            </span>
            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="text-violet-700 hover:text-violet-800 font-semibold hover:underline transition ml-1 cursor-pointer"
            >
              {t("employeeSignup.login")}
            </button>
          </div>

          <audio ref={audioRef} src="/sounds/correct.mp3" preload="auto" />
        </div>
      </motion.div>
    </div>
  );
}