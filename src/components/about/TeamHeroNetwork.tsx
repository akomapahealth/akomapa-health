"use client";

import { useState } from "react";
import Image from "@/components/common/Image";
import { cn } from "@/lib/utils";

export type ConstellationPerson = {
  id: string;
  name: string;
  title: string;
  image: string;
  /** "leadership" or a department name. */
  group: string;
};

type PlacedNode = ConstellationPerson & { x: number; y: number; size: number; ring: 1 | 2 };
type Arc = { group: string; d: string; spoke: string };

const C = 50;
const R1 = 21;
const R2 = 42;
const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: +(C + r * Math.cos(a)).toFixed(2), y: +(C + r * Math.sin(a)).toFixed(2) };
};

const LEADER_SIZE = 10.5;
const MEMBER_SIZE = 8.2;
const HEART_SIZE = 15;

/** A straight line between two circles, trimmed so it starts and ends on their edges. */
const link = (from: { x: number; y: number }, r0: number, to: { x: number; y: number }, r1: number) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const f = (n: number) => +n.toFixed(2);
  return `M${f(from.x + ux * r0)} ${f(from.y + uy * r0)}L${f(to.x - ux * r1)} ${f(to.y - uy * r1)}`;
};

/**
 * Lays the directory out as rings of care: leadership evenly on the inner ring, every member evenly
 * on the outer ring, grouped by department. Each department is an arc through its members and one
 * spoke from its middle member to the nearest leader. Coordinates are in a 100×100 box.
 */
export function buildConstellation(people: readonly ConstellationPerson[]) {
  const leaders = people.filter((p) => p.group === "leadership");
  const members = people.filter((p) => p.group !== "leadership");
  const groups = [...new Set(members.map((p) => p.group))];

  const nodes: PlacedNode[] = leaders.map((p, i) => ({
    ...p,
    ...polar(R1, -90 + (360 / Math.max(leaders.length, 1)) * i),
    size: LEADER_SIZE,
    ring: 1,
  }));
  const leaderNodes = [...nodes];

  const step = 360 / Math.max(members.length, 1);
  // Centre the first department on the top so the ring reads symmetric.
  const firstGroupSize = members.filter((p) => p.group === groups[0]).length;
  let angle = -90 - ((firstGroupSize - 1) * step) / 2;
  const arcs: Arc[] = [];
  for (const group of groups) {
    const placed = members
      .filter((p) => p.group === group)
      .map((p, i) => ({ ...p, ...polar(R2, angle + i * step), size: MEMBER_SIZE, ring: 2 as const }));
    nodes.push(...placed);
    const first = angle;
    const last = angle + (placed.length - 1) * step;
    angle = last + step;

    const a = polar(R2, first);
    const b = polar(R2, last);
    const sweep = last - first > 180 ? 1 : 0;
    const middle = placed[Math.floor((placed.length - 1) / 2)];
    const leader = leaderNodes.reduce<PlacedNode | undefined>(
      (best, n) => (!best || Math.hypot(n.x - middle.x, n.y - middle.y) < Math.hypot(best.x - middle.x, best.y - middle.y) ? n : best),
      undefined,
    );
    arcs.push({
      group,
      d: placed.length > 1 ? `M${a.x} ${a.y}A${R2} ${R2} 0 ${sweep} 1 ${b.x} ${b.y}` : "",
      spoke: leader ? link(leader, LEADER_SIZE / 2 + 0.8, middle, MEMBER_SIZE / 2 + 0.8) : "",
    });
  }
  return { nodes, arcs, groups };
}

export default function TeamHeroNetwork({ people }: { people: readonly ConstellationPerson[] }) {
  const { nodes, arcs, groups } = buildConstellation(people);
  const [active, setActive] = useState<PlacedNode | null>(null);
  const leaderSpokes = nodes.filter((n) => n.ring === 1);

  return (
    <div className="relative mx-auto w-full min-w-0">
      <div
        data-team-node-network
        aria-hidden="true"
        className={cn("constellation", active && "is-focused")}
        onPointerLeave={() => setActive(null)}
      >
        <svg viewBox="0 0 100 100" data-motion="draw">
          <circle className="constellation-ring" cx={C} cy={C} r={R1} vectorEffect="non-scaling-stroke" />
          <circle className="constellation-ring" cx={C} cy={C} r={R2} vectorEffect="non-scaling-stroke" />
          {leaderSpokes.map((n) => (
            <path
              key={n.id}
              pathLength="1"
              className={cn("constellation-spoke", active?.group === "leadership" && "is-active")}
              d={link({ x: C, y: C }, HEART_SIZE / 2 + 1, n, LEADER_SIZE / 2 + 0.8)}
            />
          ))}
          {arcs.map((arc) => (
            <g key={arc.group}>
              {arc.d ? <path pathLength="1" className={cn("constellation-arc", active?.group === arc.group && "is-active")} d={arc.d} /> : null}
              {arc.spoke ? <path pathLength="1" className={cn("constellation-spoke", active?.group === arc.group && "is-active")} d={arc.spoke} /> : null}
            </g>
          ))}
        </svg>

        <span className="constellation-node constellation-heart" style={{ left: "50%", top: "50%", width: `${HEART_SIZE}%`, height: `${HEART_SIZE}%` }}>
          <svg viewBox="0 0 48 24">
            <path d="M2 12h12l3-6 5 13 4-17 4 10h16" />
            <path className="pulse-trace pulse-trace--heart" d="M2 12h12l3-6 5 13 4-17 4 10h16" />
          </svg>
        </span>

        {nodes.map((node, i) => (
          <span
            key={node.id}
            data-team-node-portrait={node.id}
            onPointerEnter={() => setActive(node)}
            className={cn("constellation-node", active?.group === node.group && "is-active")}
            style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.size}%`, height: `${node.size}%`, ["--i" as string]: i }}
          >
            <Image src={node.image} alt="" width={96} height={96} sizes="(min-width: 1024px) 64px, 44px" className="h-full w-full object-cover object-center" />
          </span>
        ))}

        {active ? (
          <span
            className="constellation-label"
            style={
              active.y > 66
                ? { left: `${Math.min(84, Math.max(16, active.x))}%`, bottom: `${100 - active.y + active.size / 2 + 2}%` }
                : { left: `${Math.min(84, Math.max(16, active.x))}%`, top: `${active.y + active.size / 2 + 2}%` }
            }
          >
            <strong>{active.name}</strong>
            {active.title}
            {active.group !== "leadership" ? ` · ${active.group}` : ""}
          </span>
        ) : null}
      </div>
      <p className="constellation-legend" aria-hidden="true">
        <span>Leadership at the centre</span>
        <span>{groups.length} departments around it</span>
      </p>
    </div>
  );
}
