import { useState } from "react";

const STEPS = [
  { target: "new", say: "Click “New project” in the top bar." },
  { target: "blank", say: "Pick the “Blank canvas” template." },
  { target: "create", say: "Hit “Create”. Risky buttons would wait for you, this one is safe." },
];

export function ClickPathDemo() {
  const [step, setStep] = useState(0);
  const [miss, setMiss] = useState(false);
  const done = step >= STEPS.length;
  const target = done ? null : STEPS[step].target;

  const click = (id: string) => {
    if (done) return;
    if (id === target) {
      setStep((s) => s + 1);
      setMiss(false);
    } else {
      setMiss(true);
      setTimeout(() => setMiss(false), 500);
    }
  };
  const t = (id: string) => (id === target ? "fake-btn target" : "fake-btn");

  return (
    <div className="demo clickpath">
      <div className="demo-label">try it · follow the glowing ring</div>
      <div className={`fake-app ${miss ? "shake" : ""}`}>
        <div className="fake-bar">
          <span className="dots"><i /><i /><i /></span>
          <button className={t("file")} onClick={() => click("file")}>File</button>
          <button className={t("share")} onClick={() => click("share")}>Share</button>
          <button className={t("new")} onClick={() => click("new")}>New project</button>
        </div>
        <div className="fake-body">
          {step >= 1 ? (
            <div className="fake-templates">
              <button className={t("kanban")} onClick={() => click("kanban")}>Kanban</button>
              <button className={t("blank")} onClick={() => click("blank")}>Blank canvas</button>
              <button className={t("report")} onClick={() => click("report")}>Report</button>
            </div>
          ) : (
            <div className="fake-empty">No projects yet</div>
          )}
          {step >= 2 && (
            <div className="fake-footer">
              <button className={t("cancel")} onClick={() => click("cancel")}>Cancel</button>
              <button className={`${t("create")} primary`} onClick={() => click("create")}>Create</button>
            </div>
          )}
          {done && <div className="fake-done">✓ Project created</div>}
        </div>
      </div>
      <div className="cp-panel" aria-live="polite">
        {done ? (
          <>
            <span>Done in 3 clicks. </span>
            <button className="link-btn" onClick={() => setStep(0)}>Run it again ↺</button>
          </>
        ) : (
          <>
            <span className="cp-step">Step {step + 1}/{STEPS.length}</span> {miss ? "Not that one, look for the ring." : STEPS[step].say}
          </>
        )}
      </div>
    </div>
  );
}
