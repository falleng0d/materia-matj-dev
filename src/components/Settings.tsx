import { SoundProvider } from "@bruceblay/materia-ui";
import { useEffect, useState } from "react";

const themes = [
  ["classic", "Classic Blue"],
  ["mako", "Mako Green"],
  ["crimson", "Crimson"],
  ["amethyst", "Amethyst"],
  ["midnight", "Midnight"],
  ["gold", "Gold"],
];

export default function Settings() {
  const [theme, setTheme] = useState("classic");
  const [sound, setSound] = useState(false);
  useEffect(() => {
    setTheme(document.documentElement.dataset.makoTheme || "classic");
    try {
      setSound(localStorage.getItem("matj:sfx") === "on");
    } catch {}
  }, []);
  function changeTheme(value: string) {
    document.documentElement.dataset.makoTheme = value;
    setTheme(value);
    try {
      localStorage.setItem("matj:theme", value);
    } catch {}
  }
  function changeSound(enabled: boolean) {
    setSound(enabled);
    try {
      localStorage.setItem("matj:sfx", enabled ? "on" : "off");
    } catch {}
  }
  return (
    <SoundProvider enabled={sound} volume={0.3}>
      <div className="settings">
        <label className="theme-picker">
          <select
            className="mako-select-trigger"
            aria-label="Window color"
            value={theme}
            onChange={(event) => changeTheme(event.target.value)}
          >
            {themes.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <span aria-hidden="true">▾</span>
        </label>
        <div className="sfx" role="group" aria-label="Menu sound effects">
          <span>SFX</span>
          {[false, true].map((on) => (
            <button
              key={String(on)}
              type="button"
              aria-pressed={sound === on}
              onClick={() => changeSound(on)}
            >
              {on ? "On" : "Off"}
            </button>
          ))}
        </div>
      </div>
    </SoundProvider>
  );
}
