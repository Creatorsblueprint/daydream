import React from "react";

export type ProcessIconKey =
  | "imagine"
  | "design"
  | "build"
  | "launch"
  | "discover"
  | "grow";

interface ProcessIconProps {
  name: ProcessIconKey;
  className?: string;
}

export function ProcessIcon({ name, className = "w-14 h-14" }: ProcessIconProps) {
  switch (name) {
    case "imagine":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 19C28 11 52 13 61 23C70 33 67 54 56 62C45 70 23 66 15 54C7 42 10 27 19 19Z"
            fill="#EFE5D8"
          />
          <path
            d="M40 18C30.6 18 23 25.6 23 35C23 41.3 26.4 46.8 31.5 49.7V54H48.5V49.7C53.6 46.8 57 41.3 57 35C57 25.6 49.4 18 40 18Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M33 59H47" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M40 27C41 32 43 34 48 35C43 36 41 38 40 43C39 38 37 36 32 35C37 34 39 32 40 27Z"
            fill="#064EF5"
          />
        </svg>
      );

    case "design":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 22C26 12 49 12 60 21C71 30 69 52 57 61C45 70 22 66 15 54C8 42 10 32 18 22Z"
            fill="#EFE5D8"
          />
          <path
            d="M21 25C29 19 51 19 59 25"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="20" cy="25.5" r="2.5" fill="#111111" />
          <circle cx="60" cy="25.5" r="2.5" fill="#111111" />
          <rect x="37" y="18" width="6" height="6" fill="#064EF5" />
          <path
            d="M40 28L51 44L45 55H35L29 44L40 28Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M40 28V42" stroke="#111111" strokeWidth="2" />
          <circle cx="40" cy="43" r="2.6" fill="#064EF5" />
          <path d="M33 55H47V60H33V55Z" fill="#111111" />
        </svg>
      );

    case "build":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 20C28 11 51 13 61 23C71 33 67 54 55 62C43 70 22 65 15 53C8 41 10 29 19 20Z"
            fill="#EFE5D8"
          />
          <path
            d="M40 43L59 53L40 63L21 53L40 43Z"
            fill="#064EF5"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M40 31L59 41L40 51L21 41L40 31Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M40 18L59 28L40 38L21 28L40 18Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "launch":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 20C27 11 51 12 61 22C71 32 68 54 56 62C44 70 22 65 15 53C8 41 9 29 18 20Z"
            fill="#EFE5D8"
          />
          <path
            d="M55 19C43 20 33 27 28 38L41 51C52 46 59 36 60 24L55 19Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M31 35L22 38L27 45"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M44 48L41 57L34 52"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="33" r="3.5" fill="#064EF5" />
          <path
            d="M26 52C22 54 20 58 19 61C22 60 26 58 28 54"
            fill="#064EF5"
            stroke="#064EF5"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "discover":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 20C28 11 51 13 61 23C71 33 67 54 55 62C43 70 22 65 15 53C8 41 10 29 19 20Z"
            fill="#EFE5D8"
          />
          <circle
            cx="36"
            cy="36"
            r="14"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <circle cx="36" cy="36" r="6" fill="#064EF5" />
          <path
            d="M46.5 46.5L59 59"
            stroke="#111111"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "grow":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 21C27 12 51 13 61 23C71 33 67 54 56 62C45 70 22 66 15 54C8 42 9 30 18 21Z"
            fill="#EFE5D8"
          />
          <rect x="20" y="47" width="8" height="12" rx="2" fill="#111111" />
          <rect x="33" y="40" width="8" height="19" rx="2" fill="#111111" />
          <rect x="46" y="33" width="8" height="26" rx="2" fill="#064EF5" />
          <path
            d="M21 38L35 30L45 32L57 20"
            stroke="#064EF5"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M51 20H57V26"
            stroke="#064EF5"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
