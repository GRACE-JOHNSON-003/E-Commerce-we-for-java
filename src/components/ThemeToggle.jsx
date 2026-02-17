import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
        theme === "dark"
          ? "bg-slate-700/80 hover:bg-slate-600 text-yellow-400 hover:shadow-lg hover:shadow-yellow-400/20"
          : "bg-gray-200 hover:bg-gray-300 text-indigo-600 hover:shadow-lg hover:shadow-indigo-400/20"
      }`}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
};

export default ThemeToggle;
