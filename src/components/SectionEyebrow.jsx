import { useTheme } from "../context/ThemeContext";

export default function SectionEyebrow({ children, center = false }) {
  const { gold } = useTheme();
  return (
    <div className={`inline-flex items-center gap-2 text-sm font-bold ${gold} mb-4 ${center ? "justify-center w-full" : ""}`}>
      <span className="w-2 h-2  font-almarai rounded-full bg-red-600 ring-4 ring-red-600/15" />
      {children}
    </div>
  );
}
