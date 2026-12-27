// A small neural network, written from scratch. Numbers go in (the drawing's 256 squares), pass
// through one row of neurons, and come out as one score per answer. Training nudges the weights a
// tiny bit after every mistake. This is the same idea as the big ones, with about 4,000 weights
// instead of billions.

export interface Net {
  inputs: number;
  hidden: number;
  outputs: number;
  /** One row of `inputs` weights for each hidden neuron, then the same for each output. */
  w1: Float32Array;
  b1: Float32Array;
  w2: Float32Array;
  b2: Float32Array;
  /** How fast each weight is already moving. Keeping some speed makes training smoother. */
  v1: Float32Array;
  v2: Float32Array;
}

export interface Example {
  x: Float32Array;
  /** Which answer is right, counting from 0. */
  answer: number;
}

export interface Guess {
  /** How strongly each hidden neuron fired. */
  fired: Float32Array;
  /** How sure the network is of each answer. Adds up to 1. */
  chances: number[];
  /** The answer it is most sure of. */
  best: number;
}

/**
 * A brand-new network. Its weights are tiny random numbers, so at first it only guesses. Tiny,
 * so that what it learns stands out clearly when the lab draws the weights as pictures.
 */
export function makeNet(inputs: number, hidden: number, outputs: number, random: () => number): Net {
  const noise = (n: number, size: number) => Float32Array.from({ length: n }, () => (random() * 2 - 1) * size);
  return {
    inputs,
    hidden,
    outputs,
    w1: noise(inputs * hidden, 0.03),
    b1: new Float32Array(hidden).fill(0.05),
    w2: noise(hidden * outputs, 0.4),
    b2: new Float32Array(outputs),
    v1: new Float32Array(inputs * hidden),
    v2: new Float32Array(hidden * outputs),
  };
}

/** A neuron that gets a total below zero stays almost quiet. */
const LEAK = 0.06;

export function guess(net: Net, x: Float32Array): Guess {
  const { inputs, hidden, outputs, w1, b1, w2, b2 } = net;
  const fired = new Float32Array(hidden);
  for (let h = 0; h < hidden; h++) {
    let total = b1[h];
    for (let i = 0, k = h * inputs; i < inputs; i++, k++) total += w1[k] * x[i];
    fired[h] = total > 0 ? total : total * LEAK;
  }
  const scores: number[] = [];
  for (let o = 0; o < outputs; o++) {
    let total = b2[o];
    for (let h = 0; h < hidden; h++) total += w2[o * hidden + h] * fired[h];
    scores.push(total);
  }
  // Turn scores into chances that add up to 1 (this step is called softmax).
  const top = Math.max(...scores);
  const powers = scores.map((s) => Math.exp(s - top));
  const sum = powers.reduce((a, b) => a + b, 0);
  const chances = powers.map((p) => p / sum);
  return { fired, chances, best: chances.indexOf(Math.max(...chances)) };
}

const RATE = 0.02;
const KEEP_SPEED = 0.8;
/** Pulls every weight slightly toward 0, so the network can't lean too hard on one square. */
const SHRINK = 0.004;
/**
 * It aims for 92% sure, never 100%. A few drawings aren't enough to be certain of anything, and
 * without this it says "100%" about things it has never seen.
 */
const SURE_ENOUGH = 0.92;

/** Practice on these examples in this order: guess, see how wrong it was, nudge every weight. */
export function practice(net: Net, examples: readonly Example[]): void {
  const { inputs, hidden, outputs, w1, b1, w2, b2, v1, v2 } = net;
  const blame = new Float32Array(hidden);
  for (const { x, answer } of examples) {
    const { fired, chances } = guess(net, x);
    blame.fill(0);
    for (let o = 0; o < outputs; o++) {
      const error = chances[o] - (o === answer ? SURE_ENOUGH : (1 - SURE_ENOUGH) / (outputs - 1));
      b2[o] -= RATE * error;
      for (let h = 0; h < hidden; h++) {
        const k = o * hidden + h;
        blame[h] += error * w2[k];
        v2[k] = KEEP_SPEED * v2[k] - RATE * (error * fired[h] + SHRINK * w2[k]);
        w2[k] += v2[k];
      }
    }
    for (let h = 0; h < hidden; h++) {
      const error = blame[h] * (fired[h] > 0 ? 1 : LEAK);
      b1[h] -= RATE * error;
      for (let i = 0, k = h * inputs; i < inputs; i++, k++) {
        v1[k] = KEEP_SPEED * v1[k] - RATE * (error * x[i] + SHRINK * w1[k]);
        w1[k] += v1[k];
      }
    }
  }
}
