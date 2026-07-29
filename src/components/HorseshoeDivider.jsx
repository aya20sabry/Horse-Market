import { useTheme } from "../context/ThemeContext";

export default function HorseshoeDivider() {
  const { goldHex } = useTheme();
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <span className="w-16 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
      <svg width="22" height="22" viewBox="0 0 26 26" fill="none">
        <path
          d="M13 2c-5 0-8 4-8 9 0 4 2 7 2 10 0 1.2 1 2 2.2 2s2-.9 2-2c0-3-1.4-5.6-1.4-9.4 0-3.6 1.6-6.2 3.2-6.2s3.2 2.6 3.2 6.2c0 3.8-1.4 6.4-1.4 9.4 0 1.1.9 2 2 2s2.2-.8 2.2-2c0-3 2-6 2-10 0-5-3-9-8-9Z"
          stroke={goldHex}
          strokeWidth="1.6"
          fill="none"
        />
      </svg>
      <span className="w-16 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
    </div>
  );
}
