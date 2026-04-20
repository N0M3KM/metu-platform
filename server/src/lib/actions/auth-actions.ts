"use server";

import { auth } from "../auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

// ---- signUp ----
// สร้าง account ด้วย email+password เท่านั้น
// profileComplete จะเป็น false (default) → user ต้องผ่าน /auth/complete-profile
export async function signUp(email: string, password: string) {
  await auth.api.signUpEmail({
    body: {
      email,
      password,
      name: email.split("@")[0], // placeholder name ชั่วคราว
    },
    headers: await headers(),
  });
  // ไม่ redirect ที่นี่ — ให้ client handle ด้วย authClient.onSessionChange หรือ
  // หลัง signUp สำเร็จ client ตรวจ session แล้ว redirect ไป /auth/complete-profile
}

// ---- signIn ----
export async function signIn(email: string, password: string) {
  const result = await auth.api.signInEmail({
    body: { email, password },
    headers: await headers(),
  });

  if (!result?.user) {
    throw new Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
  }

  // ตรวจ profileComplete → redirect ให้เหมาะสม
  const isComplete = (result.user as any).profileComplete;
  redirect(isComplete ? "/dashboard" : "/auth/complete-profile");
}

// ---- signInSocial (Google) ----
// เป็น client-side redirect เท่านั้น — ใช้ authClient ตรง ๆ ใน component
export async function signInSocial(_provider: "google") {
  // Handled client-side via authClient.signIn.social()
  // ไม่ทำอะไรที่นี่ — ดู auth/page.tsx
}