import "app/globals.css";
import type { ReactNode } from "react";

// Isolated experimental root: no store API, session or analytics dependency.
export default function ExperienceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, background: "#070e19" }}>{children}</body>
    </html>
  );
}
