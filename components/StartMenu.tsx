import { apps } from "../src/content";
import { useWindows } from "./WindowManager";
export function StartMenu({
  dismiss,
  recruiter,
  shutdown,
}: {
  dismiss: () => void;
  recruiter: () => void;
  shutdown: () => void;
}) {
  const { open } = useWindows();
  return (
    <nav aria-label="Start menu" className="start-menu">
      {apps.map((a) => (
        <button
          key={a}
          onClick={() => {
            open(a);
            dismiss();
          }}
        >
          {a}
        </button>
      ))}
      <hr />
      <button onClick={recruiter}>Recruiter mode ↗</button>
      <button onClick={shutdown}>Shut down ⏻</button>
    </nav>
  );
}
