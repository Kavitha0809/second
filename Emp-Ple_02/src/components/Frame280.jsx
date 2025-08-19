import React, { useCallback, useState } from "react";
import styles from "./Frame280.module.css";

/**
 * Frame 280
 *
 * Matches the provided JSON spec:
 * - Container size: 811 x 23 (responsive: max-width with 100% width)
 * - Left text node for placeholder/content (default: "Test")
 * - Right chevron (13x7 vector inside a 23x23 box)
 * - Uses hooks to manage focus state and keyboard toggle
 */
const Frame280 = ({
  text = "Test",
  isOpen = false,
  onToggle,
  disabled = false,
  ariaLabel = "Open options",
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleToggle = useCallback(() => {
    if (disabled) return;
    if (typeof onToggle === "function") onToggle();
  }, [disabled, onToggle]);

  const handleKeyDown = useCallback(
    (e) => {
      if (disabled) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleToggle();
      }
    },
    [disabled, handleToggle]
  );

  return (
    <div
      className={styles.container}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      data-focused={isFocused || undefined}
      data-disabled={disabled || undefined}
    >
      <div className={styles.selectText}>{text}</div>
      <div className={styles.chevronContainer} aria-hidden>
        <div className={styles.chevronIcon}>
          <svg
            width="13"
            height="7"
            viewBox="0 0 13 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
            focusable="false"
          >
            <path
              d="M1 1L6.5 6L12 1"
              stroke="#111827"
              strokeWidth="1.89"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Frame280;
