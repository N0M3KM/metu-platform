"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InputField } from '../../components/auth/InputField';
import Image from 'next/image';
import BorderGradientAnimation from '../../components/GradientBorder';

export default function SigninPage() {
  const router = useRouter();

  const [passwordsVisible, setPasswordsVisible] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('metu_token');
    if (token) {
      router.push('/products');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    
    console.log("Form submission intercepted!");

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const response = await fetch('http://127.0.0.1:4000/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      console.log("Server Response Status:", response.status);

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem('metu_token', result.token);
        localStorage.setItem('metu_role', result.role);
        window.location.href = '/products';
      } else {
        alert(result.message || "Login failed");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      alert("Check if your Backend Server is running on Port 4000");
    }
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
      <main className="flex-grow flex flex-col lg:flex-row">
        <section className="lg:w-1/2 vibrant-mesh flex flex-col justify-center items-center p-12 relative overflow-hidden min-h-[409px] lg:min-h-screen">
          <div className="absolute inset-0 bg-neutral-900/10 backdrop-blur-[2px]"></div>
          <div className="relative z-10 text-center lg:text-left w-full max-w-md">
            <div className="mb-8 flex items-center justify-center lg:justify-start gap-3">
              <div className="w-12 h-12 bg-surface-container-lowest flex items-center justify-center rounded-xl shadow-2xl">
                <span className="icon-[mdi--star] text-primary text-3xl">blur_on</span>
              </div>
              <span className="font-headline text-3xl font-extrabold tracking-tighter text-surface-container-lowest">METU</span>
            </div>
            <h1 className="font-headline text-6xl lg:text-8xl font-extrabold tracking-tighter text-surface-container-lowest leading-none mb-6">
              Sign in
            </h1>
            <p className="font-body text-surface-container-lowest/80 text-lg max-w-sm font-medium">
              Create a Product and Start your Journey. Digital Beyond Imagination.
            </p>
          </div>
          <div className="absolute -bottom-20 -right-20 w-96 h-96 opacity-20 rotate-12">
            <div className="w-full h-full bg-primary/30 rounded-full blur-3xl"></div>
          </div>
        </section>

        <section className="lg:w-1/2 bg-background flex flex-col justify-center items-center p-8 lg:p-24">
          <div className="w-full max-w-md space-y-10">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold text-on-background tracking-tight">Log in</h2>
              <p className="text-on-surface-variant text-sm">Welcome back. The Explorer!!</p>
            </div>
            <div className="space-y-6">
              <form className="space-y-5" onSubmit={handleSubmit} method="POST"> 
                {/* Ensure name attributes match your FormData.get keys */}
                <InputField label="Email Address" id="email" type="email" placeholder="tonnambi@gmail.com" />
                <InputField label="Password" id="password" type="password" placeholder="••••••••" />

                {/* 2. ADD type="button" to the Google button so it doesn't trigger handleSubmit */}
                <BorderGradientAnimation color='#ff3636' borderRadius={8} className="w-full">
                  <button 
                    type="button" 
                    className="w-full py-4 rounded-lg bg-zinc-900 flex items-center justify-center gap-3 font-semibold text-white"
                  >
                    <Image src="/logos/google-logo.svg" alt="Google" width={20} height={20} className="w-5 h-5" />
                    Continue with Google
                  </button>
                </BorderGradientAnimation>

                <div className="pt-4">
                  {/* 3. This is the only button that should trigger the login */}
                  <button 
                    type="submit" 
                    className="w-full py-5 rounded-lg bg-gradient-to-br from-primary to-primary-container text-white font-headline font-extrabold"
                  >
                    Log in
                  </button>
                </div>
              </form>
              <p className="text-center text-on-surface-variant text-sm">
                Has no account? <a className="text-primary font-bold hover:underline decoration-2 underline-offset-4" href="/signup">Sign up here</a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

