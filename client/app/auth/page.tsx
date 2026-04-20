// app/auth/page.tsx
import { Suspense } from "react";
import AuthFormContainer from "./auth-container";

export default function AuthPage() {
  return (
    <main>
      <Suspense fallback={<div>Loading Auth...</div>}>
        <AuthFormContainer />
      </Suspense>
    </main>
  );
}