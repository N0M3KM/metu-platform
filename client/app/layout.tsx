// app/layout.tsx
import { Suspense } from "react";
import NavbarWrapper from "@/components/wrapper/NavbarWrapper";
import QueryProvider from "../components/providers/QueryProvider";
import "./globals.css";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<nav>Loading...</nav>}>
          <NavbarWrapper showCategories={true} />
        </Suspense>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}