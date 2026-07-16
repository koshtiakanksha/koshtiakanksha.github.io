import { motion, useReducedMotion } from "framer-motion";

/**
 * A credible, code-forward hero visual: a mock editor showing real R
 * {torchvision} usage that Akanksha's GSoC work made possible, plus a small
 * animated "contributions" strip. Intentionally not flashy — it reads as work.
 */
const codeLines: { indent: number; content: JSX.Element }[] = [
  { indent: 0, content: <><span className="tk-com"># torchvision for R — datasets &amp; models shipped to CRAN</span></> },
  { indent: 0, content: <><span className="tk-fn">library</span>(torchvision)</> },
  { indent: 0, content: <>&nbsp;</> },
  { indent: 0, content: <>ds <span className="tk-op">&lt;-</span> <span className="tk-fn">coco_detection_dataset</span>(</> },
  { indent: 1, content: <>root <span className="tk-op">=</span> <span className="tk-str">"./coco"</span>, train <span className="tk-op">=</span> <span className="tk-str">TRUE</span></> },
  { indent: 0, content: <>)</> },
  { indent: 0, content: <>&nbsp;</> },
  { indent: 0, content: <>model <span className="tk-op">&lt;-</span> <span className="tk-fn">model_efficientnet_b0</span>(pretrained <span className="tk-op">=</span> <span className="tk-str">TRUE</span>)</> },
  { indent: 0, content: <>pred <span className="tk-op">&lt;-</span> model(<span className="tk-fn">batch</span>)  <span className="tk-com"># GPU-ready</span></> },
];

const bars = [3, 6, 4, 8, 5, 9, 7, 10, 6, 8, 12, 9, 7, 11, 8, 6, 9, 12, 7, 10];

export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="hero-visual">
      <div className="hv-card">
        <div className="hv-titlebar">
          <span className="hv-dot" style={{ background: "#ef4444" }} />
          <span className="hv-dot" style={{ background: "#f59e0b" }} />
          <span className="hv-dot" style={{ background: "#22c55e" }} />
          <span className="hv-filename mono">torchvision-demo.R</span>
        </div>
        <pre className="hv-code">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              className="hv-code-line"
              style={{ paddingLeft: `${line.indent * 1.4}rem` }}
              initial={reduce ? undefined : { opacity: 0, x: -8 }}
              animate={reduce ? undefined : { opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.09, duration: 0.4 }}
            >
              <span className="hv-ln">{i + 1}</span>
              <span className="hv-content">{line.content}</span>
            </motion.div>
          ))}
        </pre>
      </div>

      <div className="hv-metrics">
        <div className="hv-metrics-head">
          <span className="mono">open-source contributions</span>
          <span className="hv-metrics-tag">merged</span>
        </div>
        <div className="hv-bars" role="img" aria-label="Illustrative contribution activity">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="hv-bar"
              style={{ height: `${h * 7}%` }}
              initial={reduce ? undefined : { scaleY: 0 }}
              whileInView={reduce ? undefined : { scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.03, duration: 0.4, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
