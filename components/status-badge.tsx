import type { ReactNode } from "react";
import styles from "./status-badge.module.css";

export function StatusBadge({ state, children }: { state: string; children: ReactNode }) {
  return <span className={styles.badge} data-state={state}>{children}</span>;
}
