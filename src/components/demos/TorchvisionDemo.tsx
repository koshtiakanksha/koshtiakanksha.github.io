import { useEffect, useState } from "react";

const MODELS = [
  { fn: "model_efficientnet_b0", task: "image classification" },
  { fn: "model_maxvit", task: "image classification" },
  { fn: "model_fasterrcnn_resnet50_fpn", task: "object detection" },
  { fn: "model_deeplabv3_resnet50", task: "semantic segmentation" },
  { fn: "model_fcn_resnet50", task: "semantic segmentation" },
];

export function TorchvisionDemo() {
  const [i, setI] = useState(0);
  const full = `model <- ${MODELS[i].fn}(pretrained = TRUE)`;
  const [typed, setTyped] = useState(full);

  useEffect(() => {
    setTyped("");
    let n = 0;
    const id = setInterval(() => {
      n += 2;
      setTyped(full.slice(0, n));
      if (n >= full.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [full]);

  return (
    <div className="demo torch">
      <div className="demo-label">try it · pick a model I ported</div>
      <div className="chips">
        {MODELS.map((m, k) => (
          <button key={m.fn} className={k === i ? "chip on" : "chip"} onClick={() => setI(k)}>
            {m.fn.replace("model_", "")}
          </button>
        ))}
      </div>
      <pre className="code">
        <span className="c-com"># {MODELS[i].task}, PyTorch weights, now in R</span>
        {"\n"}
        <span className="c-kw">library</span>(torchvision){"\n\n"}
        {typed}
        <span className="caret" />
        {"\n"}
        <span className="c-com">{typed.length >= full.length ? "# ✓ weights loaded, shapes match" : " "}</span>
      </pre>
      <div className="stat-row">
        <div><b>12+</b><span>merged PRs</span></div>
        <div><b>v0.7.0</b><span>on CRAN</span></div>
        <div><b>GSoC</b><span>2025</span></div>
      </div>
    </div>
  );
}
