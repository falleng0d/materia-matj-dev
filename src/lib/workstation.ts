const station = document.querySelector<HTMLElement>("[data-station]");
if (station) {
  const base = station.dataset.base!;
  const dialog = station.querySelector<HTMLDialogElement>("dialog")!;
  const openButton = station.querySelector<HTMLButtonElement>("[data-open]")!;
  const launchLabel = station.querySelector<HTMLElement>("#launch-label")!;
  const screen = station.querySelector<HTMLImageElement>("[data-machine]")!;
  const title = station.querySelector<HTMLElement>("#program-title")!;
  const modes = [...station.querySelectorAll<HTMLButtonElement>("[data-mode]")];
  const windowTitle: Record<string, string> = {
    terminal: "Terminal",
    wave: "Synth",
    pixel: "Pixel editor",
  };
  const input = station.querySelector<HTMLInputElement>("#command")!;
  let mode = "terminal";
  modes.forEach((button) =>
    button.addEventListener("click", () => {
      mode = button.dataset.mode!;
      modes.forEach((other) => {
        other.setAttribute("aria-pressed", String(other === button));
        other.toggleAttribute("data-selected", other === button);
      });
      screen.src = base + "art/" + mode + ".png";
      launchLabel.textContent = "Open " + windowTitle[mode].toLowerCase();
    }),
  );

  const tabs = [...station.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  function selectTab(selected: HTMLButtonElement) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.toggleAttribute("data-selected", active);
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")!)!.hidden =
        !active;
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
        return;
      event.preventDefault();
      const next =
        event.key === "Home"
          ? tabs[0]
          : event.key === "End"
            ? tabs.at(-1)!
            : tabs[1 - i];
      selectTab(next);
      next.focus();
    });
  });
  openButton.addEventListener("click", () => {
    title.textContent = windowTitle[mode];
    station
      .querySelectorAll<HTMLElement>("[data-program]")
      .forEach((p) => (p.hidden = p.dataset.program !== mode));
    dialog.showModal();
    if (mode === "terminal") input.focus();
  });
  station
    .querySelector(".close-program")!
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => openButton.focus());
  const log = station.querySelector<HTMLElement>(".terminal-lines")!;
  station.querySelector("form")!.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value.trim();
    const cmd = raw.toLowerCase();
    input.value = "";
    if (!raw) return;
    if (cmd === "projects" || cmd === "blog") {
      location.assign(base + cmd + "/");
      return;
    }
    if (cmd === "clear") {
      log.replaceChildren();
      return;
    }
    const responses: Record<string, string> = {
      help: "Commands: whoami, projects, blog, clear, help",
      whoami: "Mateus Junior (@falleng0d), software engineer in Berlin.",
    };
    const entry = document.createElement("div");
    entry.textContent =
      "$ " +
      raw +
      "\n" +
      (Object.hasOwn(responses, cmd)
        ? responses[cmd]
        : "Unknown command. Type help.");
    log.append(entry);
    log.scrollTop = log.scrollHeight;
  });

  const noteButtons = [
    ...station.querySelectorAll<HTMLButtonElement>("[data-note]"),
  ];
  let audio: AudioContext | undefined;
  async function playNote(i: number) {
    const status = station!.querySelector<HTMLElement>(".synth-status")!;
    try {
      audio ??= new AudioContext();
      await audio.resume();
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.type = "triangle";
      tone.frequency.value = [
        261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25,
      ][i];
      const now = audio.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      tone.connect(gain).connect(audio.destination);
      tone.start(now);
      tone.stop(now + 0.4);
      tone.onended = () => {
        tone.disconnect();
        gain.disconnect();
      };
      noteButtons[i].animate(
        [{ background: "#7cf4ff", color: "#040424" }, {}],
        { duration: 280 },
      );
      status.textContent = "Last note: " + noteButtons[i].dataset.pitch;
    } catch {
      status.textContent = "Audio is unavailable in this browser.";
    }
  }
  noteButtons.forEach((button, i) =>
    button.addEventListener("click", () => playNote(i)),
  );
  dialog.addEventListener("keydown", (event) => {
    if (
      mode !== "wave" ||
      event.repeat ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return;
    const index = "asdfghjk".indexOf(event.key.toLowerCase());
    if (index >= 0 && event.key.length === 1) {
      event.preventDefault();
      void playNote(index);
    }
  });

  const pixels = [
    ...station.querySelectorAll<HTMLButtonElement>(".pixel-board button"),
  ];
  pixels.forEach((pixel, i) => {
    pixel.addEventListener("click", () =>
      pixel.setAttribute(
        "aria-pressed",
        String(pixel.getAttribute("aria-pressed") !== "true"),
      ),
    );
    pixel.addEventListener("focus", () => {
      pixels.forEach((other) => (other.tabIndex = other === pixel ? 0 : -1));
    });
    pixel.addEventListener("keydown", (event) => {
      const offsets: Record<string, number> = {
        ArrowUp: -12,
        ArrowDown: 12,
        ArrowLeft: -1,
        ArrowRight: 1,
      };
      if (!Object.hasOwn(offsets, event.key)) return;
      event.preventDefault();
      pixels[(i + offsets[event.key] + pixels.length) % pixels.length].focus();
    });
  });
  station
    .querySelector(".clear-pixels")!
    .addEventListener("click", () =>
      pixels.forEach((pixel) => pixel.setAttribute("aria-pressed", "false")),
    );
}
