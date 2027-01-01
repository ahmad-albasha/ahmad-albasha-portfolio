import type { ReactNode } from "react";

/** Re-mounts on every navigation, giving each route a short CSS fade. Opacity only, so sticky and fixed children keep working. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
