import styles from "./venitianReveal.module.css";

const LINES = 30;

export const VenitianReveal = ({ className }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-20 flex flex-col"
  >
    {Array.from({ length: LINES }, (_, i) => (
      <div key={i} className={styles.line} style={{ "--line-index": i }} />
    ))}
  </div>
);
