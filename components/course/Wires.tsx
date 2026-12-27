// The lines between the layers of the course network. Every neuron connects to all five in the next
// layer. A line takes on its unit's color as that module's lessons get finished, like a signal
// getting stronger. The picked module's lines are drawn on top so you can follow them.

import { signal, type Layer } from "@/core/course/network";

interface Props {
  layers: Layer[];
  height: number;
  /** How far down the middle of each row is, in the same units as `height`. */
  rowAt: (row: number) => number;
  picked?: number;
}

const x = (layer: number) => layer * 100 + 50;
/** Leaves sideways, crosses in the gap between two columns (so it misses the labels), arrives sideways. */
const wire = (layer: number, from: number, to: number) => `M${x(layer)} ${from} C${x(layer) + 84} ${from} ${x(layer) + 16} ${to} ${x(layer + 1)} ${to}`;

export default function Wires({ layers, height, rowAt, picked }: Props) {
  const fan = (layer: number, row: number) => layers[layer + 1].neurons.map((_, to) => wire(layer, rowAt(row), rowAt(to))).join("");
  const sources = layers.slice(0, -1).flatMap((l, i) => l.neurons.map((n, row) => ({ n, unit: l.number, d: fan(i, row) })));

  const pickedLayer = layers.findIndex((l) => l.neurons.some((n) => n.number === picked));
  const pickedRow = pickedLayer < 0 ? -1 : layers[pickedLayer].neurons.findIndex((n) => n.number === picked);
  const pickedLines =
    pickedLayer < 0
      ? ""
      : (pickedLayer > 0 ? layers[pickedLayer - 1].neurons.map((_, from) => wire(pickedLayer - 1, rowAt(from), rowAt(pickedRow))).join("") : "") +
        (pickedLayer < layers.length - 1 ? fan(pickedLayer, pickedRow) : "");

  return (
    <svg viewBox={`0 0 ${layers.length * 100} ${height}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
      <path d={sources.map((s) => s.d).join("")} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <g className="fig-wipe">
        {sources
          .filter((s) => signal(s.n) > 0)
          .map((s) => (
            <path
              key={s.n.number}
              data-unit={s.unit}
              d={s.d}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{ stroke: `color-mix(in srgb, var(--unit) ${Math.round(12 + 48 * signal(s.n))}%, var(--surface))` }}
            />
          ))}
      </g>
      {pickedLines && <path key={picked} data-unit={layers[pickedLayer].number} d={pickedLines} stroke="var(--unit)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="wire-picked" />}
    </svg>
  );
}
