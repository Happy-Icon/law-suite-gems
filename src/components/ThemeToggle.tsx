import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("ce-theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggle = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("ce-theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <button
      onClick={toggle}
      className="relative p-2 rounded-full transition-colors hover:bg-accent/50"
      aria-label="Toggle theme"
    >
      <Sun className={`h-5 w-5 transition-all ${dark ? "scale-0 opacity-0 absolute" : "scale-100 opacity-100"}`} />
      <Moon className={`h-5 w-5 transition-all ${dark ? "scale-100 opacity-100" : "scale-0 opacity-0 absolute"}`} />
    </button>
  );
};

export default ThemeToggle;
