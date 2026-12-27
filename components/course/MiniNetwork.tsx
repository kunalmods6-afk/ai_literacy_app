// The whole course network at a glance, without names: for the home page.

import type { Layer } from "@/core/course/network";
import Neuron from "./Neuron";
import Wires from "./Wires";

export default function MiniNetwork({ layers, next }: { layers: Layer[]; next?: number }) {
  return (
    <div className="mini-network relative grid grid-cols-6" aria-hidden>
      <Wires layers={layers} height={500} rowAt={(row) => row * 100 + 50} picked={next} />
      {layers.map((l) => (
        <div key={l.number} className="relative grid">
          {l.neurons.map((n) => (
            <span key={n.number} className="grid place-items-center">
              <Neuron neuron={n} className={`mini-neuron ${n.number === next ? "mini-neuron--next" : ""}`} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
