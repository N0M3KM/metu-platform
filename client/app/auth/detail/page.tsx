"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { completeProfile, getCountries } from "@/server/lib/actions/profile-actions";
import { authClient } from "lib/auth-client";

// ---- Types ----
type Country = { country_id: number; name: string; country_code: number };
type GenderEnum = "MALE" | "FEMALE" | "OTHER";
type FormData = {
  username: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: GenderEnum | "";
  countryId: number | null;
};

const STEPS = ["account", "personal", "birthday", "location"] as const;
type Step = (typeof STEPS)[number];

const STEP_LABELS: Record<Step, string> = {
  account: "Account",
  personal: "Personal",
  birthday: "Birthday",
  location: "Location",
};

const GENDER_OPTIONS: { value: GenderEnum; label: string; emoji: string }[] = [
  { value: "MALE", label: "Male", emoji: "♂" },
  { value: "FEMALE", label: "Female", emoji: "♀" },
  { value: "OTHER", label: "Other", emoji: "◎" },
];

export default function CompleteProfilePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    username: "",
    firstName: "",
    lastName: "",
    birthDate: "",
    gender: "",
    countryId: null,
  });
  const [countries, setCountries] = useState<Country[]>([]);
  const [countrySearch, setCountrySearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [error, setError] = useState("");
  const [userMeta, setUserMeta] = useState<{
    name?: string;
    image?: string;
    isGoogle: boolean;
  }>({ isGoogle: false });

  useEffect(() => {
    const init = async () => {
      const [{ data: session }, countriesData] = await Promise.all([
        authClient.getSession(),
        getCountries(),
      ]);

      if (!session?.user) {
        router.replace("/auth");
        return;
      }
      if ((session.user as any).profileComplete) {
        router.replace("/dashboard");
        return;
      }

      // Google users have image but no password stored in accounts
      const isGoogle = !!(session.user as any).image;
      const googleName = session.user.name ?? "";
      const parts = googleName.trim().split(" ");
      const gFirst = parts[0] ?? "";
      const gLast = parts.slice(1).join(" ");

      setUserMeta({ name: googleName, image: (session.user as any).image, isGoogle });

      if (isGoogle && googleName) {
        setForm((f) => ({ ...f, firstName: gFirst, lastName: gLast }));
      }

      setCountries(countriesData);
      setIsPageLoading(false);
    };
    init();
  }, [router]);

  const setField = (key: keyof FormData, value: FormData[keyof FormData]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = (): string => {
    if (currentStep === 0) {
      if (!form.username.trim() || form.username.length < 3)
        return "Username ต้องมีอย่างน้อย 3 ตัวอักษร";
      if (!/^[a-zA-Z0-9_]+$/.test(form.username))
        return "Username ใช้ได้แค่ a-z, 0-9 และ _";
    }
    if (currentStep === 1) {
      if (!form.firstName.trim()) return "กรุณากรอก First Name";
      if (!form.lastName.trim()) return "กรุณากรอก Last Name";
    }
    if (currentStep === 2) {
      if (!form.birthDate) return "กรุณาเลือกวันเกิด";
      const age =
        (Date.now() - new Date(form.birthDate).getTime()) /
        (1000 * 60 * 60 * 24 * 365);
      if (age < 13) return "ต้องมีอายุอย่างน้อย 13 ปี";
      if (!form.gender) return "กรุณาเลือกเพศ";
    }
    if (currentStep === 3) {
      if (!form.countryId) return "กรุณาเลือกประเทศ";
    }
    return "";
  };

  const handleNext = () => {
    setError("");
    const err = validate();
    if (err) { setError(err); return; }
    setCurrentStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    setError("");
    const err = validate();
    if (err) { setError(err); return; }
    setIsLoading(true);
    try {
      await completeProfile({
        username: form.username,
        firstName: form.firstName,
        lastName: form.lastName,
        birthDate: form.birthDate,
        gender: form.gender as GenderEnum,
        countryId: form.countryId!,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "เกิดข้อผิดพลาด กรุณาลองใหม่");
      setIsLoading(false);
    }
  };

  const filteredCountries = countries.filter((c) =>
    c.name.toLowerCase().includes(countrySearch.toLowerCase())
  );
  const selectedCountry = countries.find((c) => c.country_id === form.countryId);
  const isLastStep = currentStep === STEPS.length - 1;
  const progressPct = ((currentStep + 1) / STEPS.length) * 100;

  if (isPageLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-yellow-400/30 border-t-yellow-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-20"
          style={{ background: "radial-gradient(ellipse, #FFD16C 0%, transparent 70%)" }}
        />
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="mb-8 text-center">
          {userMeta.image && (
            <div className="mx-auto mb-4 w-14 h-14 rounded-full overflow-hidden ring-2 ring-yellow-400/40 ring-offset-2 ring-offset-[#0a0a0a]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={userMeta.image} alt="" className="w-full h-full object-cover" />
            </div>
          )}
          <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-[0.2em] mb-2">
            {userMeta.isGoogle ? "Signed in with Google" : "Almost there"}
          </p>
          <h1 className="text-white font-black text-3xl sm:text-4xl tracking-tight">
            Complete your profile
          </h1>
        </div>

        {/* Step indicators */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            {STEPS.map((step, i) => (
              <div key={step} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${
                    i < currentStep
                      ? "bg-yellow-400 text-black"
                      : i === currentStep
                      ? "bg-yellow-400/15 text-yellow-400 ring-1 ring-yellow-400/50"
                      : "bg-zinc-800/80 text-zinc-600"
                  }`}
                >
                  {i < currentStep ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`text-[9px] font-bold uppercase tracking-widest transition-colors ${
                    i === currentStep
                      ? "text-yellow-400"
                      : i < currentStep
                      ? "text-zinc-400"
                      : "text-zinc-700"
                  }`}
                >
                  {STEP_LABELS[step]}
                </span>
              </div>
            ))}
          </div>
          <div className="h-[2px] bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md">

          {/* STEP 0: Username */}
          {currentStep === 0 && (
            <div className="space-y-5">
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                Choose a Username
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold text-sm select-none">
                  @
                </span>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) =>
                    setField("username", e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
                  }
                  placeholder="your_username"
                  maxLength={20}
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && handleNext()}
                  className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl pl-9 pr-12 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition-all text-sm font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-600">
                  {form.username.length}/20
                </span>
              </div>
              <p className="text-zinc-600 text-xs leading-relaxed">
                ตัวอักษร a–z, ตัวเลข และ _ · 3–20 ตัวอักษร
              </p>
            </div>
          )}

          {/* STEP 1: First + Last Name */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setField("firstName", e.target.value)}
                    placeholder="John"
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && handleNext()}
                    className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl px-4 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) => setField("lastName", e.target.value)}
                    placeholder="Doe"
                    onKeyDown={(e) => e.key === "Enter" && handleNext()}
                    className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl px-4 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition-all text-sm font-medium"
                  />
                </div>
              </div>
              {userMeta.isGoogle && (
                <p className="text-zinc-600 text-xs bg-zinc-800/50 rounded-lg px-3 py-2.5">
                  ✦ Pre-filled จาก Google account — แก้ไขได้หากต้องการ
                </p>
              )}
            </div>
          )}

          {/* STEP 2: Birthday + Gender */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => setField("birthDate", e.target.value)}
                  max={new Date().toISOString().split("T")[0]}
                  autoFocus
                  className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition-all text-sm [color-scheme:dark]"
                />
                <p className="text-zinc-600 text-xs mt-2">ต้องมีอายุอย่างน้อย 13 ปี</p>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                  Gender
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {GENDER_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setField("gender", opt.value)}
                      className={`relative flex flex-col items-center justify-center py-5 rounded-xl border transition-all duration-200 ${
                        form.gender === opt.value
                          ? "border-yellow-400/60 bg-yellow-400/10 text-white"
                          : "border-zinc-700/80 bg-zinc-800/50 text-zinc-400 hover:border-zinc-600"
                      }`}
                    >
                      {form.gender === opt.value && (
                        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-yellow-400" />
                      )}
                      <span className="text-xl mb-1.5">{opt.emoji}</span>
                      <span className="text-xs font-bold">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Country */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 mb-3">
                Country
              </label>

              {selectedCountry ? (
                <div className="flex items-center gap-3 bg-yellow-400/10 border border-yellow-400/30 rounded-xl px-4 py-3.5">
                  <span className="text-yellow-400 font-black text-sm">✓</span>
                  <span className="text-white text-sm font-semibold flex-1">
                    {selectedCountry.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setField("countryId", null); setCountrySearch(""); }}
                    className="text-zinc-500 hover:text-zinc-300 text-xs underline transition-colors"
                  >
                    change
                  </button>
                </div>
              ) : (
                <>
                  <div className="relative">
                    <svg
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <input
                      type="text"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder="Search country..."
                      autoFocus
                      className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl pl-10 pr-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition-all text-sm"
                    />
                  </div>
                  <div className="max-h-52 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/60 divide-y divide-zinc-800/50">
                    {filteredCountries.length === 0 ? (
                      <p className="text-zinc-600 text-sm text-center py-6">
                        ไม่พบประเทศที่ค้นหา
                      </p>
                    ) : (
                      filteredCountries.slice(0, 50).map((country) => (
                        <button
                          key={country.country_id}
                          type="button"
                          onClick={() => setField("countryId", country.country_id)}
                          className="w-full text-left px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition-colors"
                        >
                          {country.name}
                        </button>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-5 flex items-start gap-2.5 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <span className="text-red-400 mt-0.5">⚠</span>
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="mt-4 flex gap-3">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={() => { setError(""); setCurrentStep((s) => s - 1); }}
              className="w-14 h-14 rounded-xl bg-zinc-800/80 border border-zinc-700/80 text-zinc-300 font-bold hover:bg-zinc-700 transition-all flex-shrink-0"
            >
              ←
            </button>
          )}
          <button
            type="button"
            onClick={isLastStep ? handleSubmit : handleNext}
            disabled={isLoading}
            className="flex-1 h-14 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 text-black font-black text-sm tracking-wide hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Saving...
              </span>
            ) : isLastStep ? (
              "Complete Setup ✓"
            ) : (
              "Continue →"
            )}
          </button>
        </div>

        <p className="text-center text-zinc-700 text-xs mt-5">
          Step {currentStep + 1} of {STEPS.length}
        </p>
      </div>
    </div>
  );
}
