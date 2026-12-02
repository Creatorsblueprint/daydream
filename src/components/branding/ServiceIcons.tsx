import React from "react";

export type ServiceIconKey =
  | "websites"
  | "apps"
  | "software"
  | "ai"
  | "automation"
  | "growth";

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = "w-16 h-16" }: ServiceIconProps) {
  switch (name) {
    case "websites":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 22C24 14 48 12 60 19C71 26 70 49 60 59C50 69 24 68 16 57C8 46 12 30 18 22Z"
            fill="#EFE5D8"
          />
          <rect
            x="14"
            y="21"
            width="46"
            height="34"
            rx="4"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 25C14 22.7909 15.7909 21 18 21H56C58.2091 21 60 22.7909 60 25V29H14V25Z"
            fill="#111111"
          />
          <circle cx="20" cy="25" r="1.4" fill="#F7F1E7" />
          <circle cx="25" cy="25" r="1.4" fill="#F7F1E7" />
          <circle cx="30" cy="25" r="1.4" fill="#064EF5" />
          <path d="M22 48L31 36L39 44L44 39L52 48H22Z" fill="#111111" />
          <circle cx="45" cy="34.5" r="2.2" fill="#064EF5" />
          <path
            d="M51 43L63 48L57 50.5L54.5 56.5L51 43Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "apps":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M21 17C30 10 53 13 61 23C69 33 65 55 54 63C43 71 23 65 16 53C9 41 12 24 21 17Z"
            fill="#EFE5D8"
          />
          <g transform="rotate(8 40 40)">
            <rect
              x="24"
              y="13"
              width="32"
              height="54"
              rx="6"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2.2"
            />
            <path d="M35 18H45" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
            <rect x="30" y="25" width="8.5" height="8.5" rx="2" fill="#064EF5" />
            <rect x="41.5" y="25" width="8.5" height="8.5" rx="2" fill="#111111" />
            <rect
              x="30"
              y="36.5"
              width="8.5"
              height="8.5"
              rx="2"
              fill="#EFE5D8"
              stroke="#111111"
              strokeWidth="1.8"
            />
            <rect x="41.5" y="36.5" width="8.5" height="8.5" rx="2" fill="#064EF5" />
            <path d="M31 52H49" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case "software":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 22C25 13 48 13 59 21C70 29 69 51 58 60C47 69 24 67 16 55C8 43 9 31 17 22Z"
            fill="#EFE5D8"
          />
          <rect x="20" y="20" width="44" height="33" rx="5" fill="#064EF5" />
          <rect
            x="16"
            y="25"
            width="44"
            height="33"
            rx="5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <path
            d="M29 37L23.5 41.5L29 46"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M47 37L52.5 41.5L47 46"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M40.5 34.5L35.5 48.5"
            stroke="#064EF5"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 20C28 12 52 14 61 24C70 34 67 55 56 63C45 71 23 67 15 55C7 43 10 28 19 20Z"
            fill="#EFE5D8"
          />
          <path
            d="M38 18C39.8 31 46 37.2 59 39C46 40.8 39.8 47 38 60C36.2 47 30 40.8 17 39C30 37.2 36.2 31 38 18Z"
            fill="#111111"
          />
          <path
            d="M58 14C58.8 19 61 21.2 66 22C61 22.8 58.8 25 58 30C57.2 25 55 22.8 50 22C55 21.2 57.2 19 58 14Z"
            fill="#064EF5"
          />
        </svg>
      );

    case "automation":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 24C24 14 48 13 60 22C72 31 69 52 58 61C47 70 23 67 15 56C7 45 8 34 16 24Z"
            fill="#EFE5D8"
          />
          <rect
            x="26"
            y="21"
            width="38"
            height="17"
            rx="8.5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <circle
            cx="35"
            cy="29.5"
            r="5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <rect
            x="16"
            y="42"
            width="38"
            height="17"
            rx="8.5"
            fill="#064EF5"
            stroke="#111111"
            strokeWidth="2.2"
          />
          <circle
            cx="45"
            cy="50.5"
            r="5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
          />
        </svg>
      );

    case "growth":
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 20C28 12 52 14 62 24C72 34 68 55 56 63C44 71 22 66 15 54C8 42 8 28 18 20Z"
            fill="#EFE5D8"
          />
          <path
            d="M47 22L22 36L28 47L53 49L47 22Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M46 21L55 49" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 45L32 58H25L21 46" fill="#111111" />
          <path
            d="M16 39C14 40 14 44 17 45"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M57 25L63 22" stroke="#064EF5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M59 33L66 33" stroke="#064EF5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M58 41L64 44" stroke="#064EF5" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}
