import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { MobileActions } from "@/components/mobile-actions";
import { MotionEffects } from "@/components/motion-effects";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";

/** Shared chrome for every page: header, footer, floating actions. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      {children}
      <Footer />
      <MobileActions />
      <MotionEffects />
    </>
  );
}
