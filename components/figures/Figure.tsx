// Draws one lesson picture from its data (core/figures). Runs on the server, so students' browsers
// get the finished drawing and never download the drawing code or the other pictures.

import type { ReactNode } from "react";
import type { Figure as FigureData } from "@/core/figures/types";
import { Bars, Curve, Cut, Day, Feed, Gap, Mix, Plots, Scale, Span, Tally, Timeline } from "./charts";
import { Balance, Cards, Chain, Checks, Flow, Fork, Hub, Ladder, Net, Neuron, Steps, Tree, Versus, Voices } from "./diagrams";
import { Scene } from "./scenes";
import { Address, Ask, Chat, Document, Parts, Photos, Post, Results, Split, Table } from "./screens";
import WordTiles from "./WordTiles";

function draw(f: FigureData): ReactNode {
  switch (f.kind) {
    case "flow": return <Flow {...f} />;
    case "cards": return <Cards {...f} />;
    case "versus": return <Versus {...f} />;
    case "checks": return <Checks {...f} />;
    case "steps": return <Steps {...f} />;
    case "hub": return <Hub {...f} />;
    case "ladder": return <Ladder {...f} />;
    case "tree": return <Tree {...f} />;
    case "net": return <Net {...f} />;
    case "neuron": return <Neuron {...f} />;
    case "balance": return <Balance {...f} />;
    case "fork": return <Fork {...f} />;
    case "voices": return <Voices {...f} />;
    case "chain": return <Chain {...f} />;
    case "scale": return <Scale {...f} />;
    case "span": return <Span {...f} />;
    case "timeline": return <Timeline {...f} />;
    case "curve": return <Curve {...f} />;
    case "bars": return <Bars {...f} />;
    case "plots": return <Plots {...f} />;
    case "tally": return <Tally {...f} />;
    case "feed": return <Feed {...f} />;
    case "cut": return <Cut {...f} />;
    case "day": return <Day {...f} />;
    case "mix": return <Mix {...f} />;
    case "gap": return <Gap {...f} />;
    case "photos": return <Photos {...f} />;
    case "split": return <Split {...f} />;
    case "chat": return <Chat {...f} />;
    case "parts": return <Parts {...f} />;
    case "ask": return <Ask {...f} />;
    case "address": return <Address {...f} />;
    case "post": return <Post {...f} />;
    case "results": return <Results {...f} />;
    case "document": return <Document {...f} />;
    case "table": return <Table {...f} />;
    case "words": return <WordTiles rows={f.rows} />;
    case "scene": return <Scene name={f.name} />;
  }
}

export default function Figure({ figure }: { figure: FigureData }) {
  return (
    <figure className="@container">
      {figure.kind === "versus" ? draw(figure) : <div className="rounded-3xl bg-surface p-5 @sm:p-6">{draw(figure)}</div>}
      {figure.note && <figcaption data-read className="mt-2.5 px-1 text-[0.875rem] leading-snug text-pretty text-muted">{figure.note}</figcaption>}
    </figure>
  );
}
