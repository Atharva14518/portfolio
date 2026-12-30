import { useState } from "react";
import { profile, projects, contact } from "../../src/content";
export function TerminalWindow() {
  const [lines, set] = useState<string[]>([]),
    [value, input] = useState("");
  const replies: Record<string, string> = {
    help: "help  whoami  projects  contact  clear",
    whoami: profile.name + " / " + profile.role,
    projects: projects.map((p) => p.title).join(", ") || "No projects listed yet.",
    contact: contact.email,
  };
  return (
    <div className="terminal">
      <p>Atharv Bacchewar shell · type help</p>
      <pre aria-live="polite">{lines.join("\n")}</pre>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cmd = value.trim().toLowerCase();
          if (cmd === "clear") set([]);
          else if (cmd)
            set([
              ...lines,
              "$ " + value,
              Object.hasOwn(replies, cmd)
                ? replies[cmd]
                : "Unknown command: " + cmd,
            ]);
          input("");
        }}
      >
        <label>
          ${" "}
          <input
            aria-label="Terminal command"
            value={value}
            onChange={(e) => input(e.target.value)}
            spellCheck={false}
            autoComplete="off"
          />
        </label>
      </form>
    </div>
  );
}
