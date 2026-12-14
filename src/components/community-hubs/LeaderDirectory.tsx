"use client";

import { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { HubLeader } from "@/lib/types";
import PeopleMotionGrid from "./PeopleMotionGrid";
import HubLeaderDialog from "./HubLeaderDialog";

export default function LeaderDirectory({
  leaders,
  hubName,
}: {
  leaders: HubLeader[];
  hubName: string;
}) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [portraits, setPortraits] = useState(false);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = leaders.filter(({ name, role, affiliation }) => {
    const text = [name, role, affiliation].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  return (
    <div className="hub-directory" data-view={portraits ? "portraits" : "list"}>
      <div className="directory-bar">
        <div className="directory-search">
          <Search size={19} aria-hidden />
          <input
            ref={search}
            type="text"
            aria-label="Search leaders by name, role or affiliation"
            placeholder="Find a name, role or affiliation"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear leader search"
              onClick={() => {
                search.current?.focus();
                setQuery("");
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <span role="status" className="text-sm text-fg-muted">
          {matches.length} of {leaders.length} leaders
        </span>
        <div
          role="group"
          aria-label="Directory view"
          className="directory-view"
        >
          <button
            type="button"
            aria-pressed={!portraits}
            onClick={() => setPortraits(false)}
          >
            List
          </button>
          <button
            type="button"
            aria-pressed={portraits}
            onClick={() => setPortraits(true)}
          >
            Portraits
          </button>
        </div>
      </div>
      {matches.length ? (
        <PeopleMotionGrid className="leader-list">
          {matches.map((leader) => (
            <HubLeaderDialog
              key={leader.id}
              leader={leader}
              hubName={hubName}
              portraits={portraits}
            />
          ))}
        </PeopleMotionGrid>
      ) : (
        <p className="py-8">
          No matches. Try a shorter name or a different role.
        </p>
      )}
    </div>
  );
}
