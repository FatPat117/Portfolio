import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export default function ThemeToggle() {
	const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

	function toggle() {
		document.documentElement.classList.toggle("dark", !dark);
		setDark(!dark);
		try {
			localStorage.setItem("theme", dark ? "light" : "dark");
		} catch {
			// The theme still works when storage is unavailable.
		}
	}

	return (
		<button className="icon-button" onClick={toggle}
			aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
			{dark ? <Sun size={19} /> : <Moon size={19} />}
		</button>
	);
}
