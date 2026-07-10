"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TrendCard } from "./trend-card";
import type { TrendingTopic } from "@/types/trends";

interface TrendingTopicsListProps {
  trends: TrendingTopic[];
}

export function TrendingTopicsList({ trends }: TrendingTopicsListProps) {
  const [search, setSearch] = useState("");

  const filtered = trends.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search trends..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        {filtered.map((trend) => (
          <TrendCard key={trend.name} trend={trend} />
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No trends found
          </p>
        )}
      </div>
    </div>
  );
}
