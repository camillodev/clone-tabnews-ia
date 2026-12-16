"use client";

import { useState } from "react";
import styles from "./votes.module.css";

type Vote = -1 | 0 | 1;

export function Votes() {
  const [vote, setVote] = useState<Vote>(0);
  const toggle = (next: Vote) => setVote(vote === next ? 0 : next);

  return (
    <div className={styles.votes}>
      <button
        type="button"
        className={`${styles.button} ${styles.up}`}
        aria-label="Votar a favor"
        aria-pressed={vote === 1}
        onClick={() => toggle(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 15l7-7 7 7" />
        </svg>
      </button>

      <output className={styles.count} aria-label="TabCoins">
        <span key={vote}>{1 + vote}</span>
      </output>

      <button
        type="button"
        className={`${styles.button} ${styles.down}`}
        aria-label="Votar contra"
        aria-pressed={vote === -1}
        onClick={() => toggle(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
    </div>
  );
}
