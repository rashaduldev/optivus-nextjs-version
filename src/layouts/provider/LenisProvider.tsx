"use client";
import { ReactNode } from "react";
// import AOS from 'aos';
import useLenis from "@/hooks/useLenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  useLenis();
  // AOS.init();
  return <>{children}</>;
}
