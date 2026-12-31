"use client";
import { Printer } from "lucide-react";

export function PrintButton() {
  return <button type="button" className="btn-quest" onClick={() => window.print()}><Printer className="h-5 w-5" aria-hidden /> In phiếu</button>;
}
