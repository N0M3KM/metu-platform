"use client";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "lib/auth-client";
import { InputField } from "../../components/auth/InputField";
import BorderGradientAnimation from "../../components/GradientBorder";

export default function AuthFormContainer () {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [passwordsVisible, setPasswordsVisible] = useState(false);

  useEffect(() => {
    const type = searchParams.get("type");
 
    if (type === "register") {
      setIsSignIn(false);
    } else {
      setIsSignIn(true);
    }
  }, [searchParams]);

  const handlePostAuth = async () => {
    const { data: session } = await authClient.getSession();
    if (!session?.user) return;
    const isComplete = (session.user as any).profileComplete;
    router.push(isComplete ? "/dashboard" : "/auth/detail");
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    setError("");
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/auth/detail", 
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
      setIsLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (isSignIn) {

        const { error: signInError } = await authClient.signIn.email({
          email,
          password,
        });
        if (signInError) throw new Error(signInError.message ?? "Sign in failed");
        await handlePostAuth();
      } else {
        if (password !== confirmedPassword) {
          throw new Error("รหัสผ่านไม่ตรงกัน");
        }
        if (password.length < 8) {
          throw new Error("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
        }

        const { error: signUpError } = await authClient.signUp.email({
          email,
          password,
          name: email.split("@")[0],
        });
        if (signUpError) throw new Error(signUpError.message ?? "Sign up failed");

        router.push("/auth/detail");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
      <main className="flex-grow flex flex-col lg:flex-row">
        {/* Left Side: Branding */}
        <section className="lg:w-1/2 vibrant-mesh flex flex-col justify-center items-center p-12 relative overflow-hidden min-h-[409px] lg:min-h-screen">
          <div className="relative z-10 text-center lg:text-left w-full max-w-md">
            <h1 className="font-headline text-6xl lg:text-8xl font-extrabold text-white leading-none mb-6">
              {isSignIn ? "Welcome Back" : "Sign up"}
            </h1>
            <p className="font-body text-white/80 text-lg">
              {isSignIn
                ? "Continue your journey in the digital vault."
                : "Enter the world's most exclusive digital vault."}
            </p>
          </div>
        </section>

        {/* Right Side: Form */}
        <section className="lg:w-1/2 bg-black flex flex-col justify-center items-center p-8 lg:p-24">
          <div className="w-full max-w-md space-y-8">
            <h2 className="font-headline text-3xl font-bold text-white">
              {isSignIn ? "Sign in to your account" : "Create your account"}
            </h2>

            <form className="space-y-5" onSubmit={handleAuth}>
              <InputField
                label="Email Address"
                placeholder="you@example.com"
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <InputField
                label="Password"
                type={passwordsVisible ? "text" : "password"}
                id="password"
                value={password}
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                showVisibilityToggle={true}
                isVisible={passwordsVisible}
                onToggle={() => setPasswordsVisible(!passwordsVisible)}
              />

              {!isSignIn && (
                <InputField
                  label="Confirm Password"
                  type="password"
                  id="confirm-password"
                  placeholder="••••••••"
                  value={confirmedPassword}
                  isVisible={passwordsVisible}
                  onChange={(e) => setConfirmedPassword(e.target.value)}
                />
              )}

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-white/10" />
                <span className="flex-shrink mx-4 text-zinc-600 text-[10px] uppercase tracking-widest font-bold">
                  Or with Google
                </span>
                <div className="flex-grow border-t border-white/10" />
              </div>

              <BorderGradientAnimation color="#FFD16C" borderRadius={8} className="w-full">
                <button
                  type="button"
                  onClick={handleGoogleAuth}
                  disabled={isLoading}
                  className="w-full py-4 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center gap-3 font-semibold text-white hover:bg-zinc-800 transition-all duration-300 disabled:opacity-60"
                >
                  <Image
                    src="/logos/google-logo.svg"
                    alt="Google"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  {isSignIn ? "Sign in with Google" : "Sign up with Google"}
                </button>
              </BorderGradientAnimation>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-5 rounded-lg bg-gradient-to-br from-metu-yellow to-yellow-600 font-extrabold text-lg disabled:opacity-60"
              >
                {isLoading
                  ? "Processing..."
                  : isSignIn
                  ? "Sign In"
                  : "Create Account"}
              </button>
            </form>

            <p className="text-center text-zinc-500 text-sm">
              {isSignIn ? "Don't have an account?" : "Already a member?"}{" "}
              <button
                onClick={() => { setIsSignIn(!isSignIn); setError(""); }}
                className="text-metu-yellow font-bold hover:underline"
              >
                {isSignIn ? "Sign up here" : "Sign in here"}
              </button>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}