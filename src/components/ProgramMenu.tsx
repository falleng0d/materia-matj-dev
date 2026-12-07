import { Card, CardTitle, Separator } from "@bruceblay/materia-ui";

const programs = [
  { id: "terminal", label: "Terminal", orb: "magic" },
  { id: "wave", label: "Synth", orb: "support" },
  { id: "pixel", label: "Pixel", orb: "independent" },
];

export default function ProgramMenu() {
  return (
    <Card className="program-menu">
      <CardTitle>Commands</CardTitle>
      <Separator />
      <div role="group" aria-label="Workstation mode">
        {programs.map(({ id, label, orb }, i) => (
          <button
            key={id}
            type="button"
            className="mako-list-item mode"
            data-mode={id}
            aria-pressed={i === 0}
            data-selected={i === 0 ? "" : undefined}
          >
            <span
              aria-hidden="true"
              className={`mako-materia-orb mako-materia-orb--${orb}`}
            />
            {label}
          </button>
        ))}
      </div>
      <button type="button" className="mako-button launch" data-open="">
        <span id="launch-label">Open terminal</span>{" "}
        <span aria-hidden="true">›</span>
      </button>
    </Card>
  );
}
