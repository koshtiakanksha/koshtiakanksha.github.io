import { asset } from "../../lib/asset";

export function FireDemo() {
  return (
    <a className="demo fire shot-frame" href="https://fire-gap-tracker.vercel.app/" target="_blank" rel="noreferrer">
      <div className="demo-label">real screenshot · click to open the live app</div>
      <div className="browser">
        <div className="browser-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="url">fire-gap-tracker.vercel.app</span>
        </div>
        <img src={asset("shots/fire.jpg")} alt="FIRE Gap Tracker dashboard showing FIRE number, progress and required monthly investment" loading="lazy" />
      </div>
      <span className="open-live">Open live demo ↗</span>
    </a>
  );
}
