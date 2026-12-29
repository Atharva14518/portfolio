import { profile } from "../src/content";
export function BootScreen({ start }: { start: () => void }) {
  return (
    <main className="boot">
      <div className="boot-frame">
        <header className="system-line">
          <b>▦ PAPERDESK</b>
          <span>SYS / 01</span>
        </header>
        <section className="boot-center">
          <div className="boot-mark" aria-hidden="true">
            ▰<i>✳</i>
          </div>
          <p className="eyebrow">PERSONAL COMPUTER</p>
          <h1>
            {profile.name}
            <em>.exe</em>
          </h1>
          <button className="primary" onClick={start}>
            START ↗
          </button>
          <p className="hint">Press Start to wake the workstation.</p>
        </section>
        <footer className="system-line">
          <span>● SYSTEM READY</span>
          <span>PORTFOLIO OS</span>
        </footer>
      </div>
    </main>
  );
}
