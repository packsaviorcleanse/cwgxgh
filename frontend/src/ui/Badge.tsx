// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";
import type { Tone } from "./format";

export function Badge({ tone = "neutral", children, title }: { tone?: Tone; children: ReactNode; title?: string }) {
  return (
    <span className={`badge ${tone}`} title={title}>
      {children}
    </span>
  );
}
