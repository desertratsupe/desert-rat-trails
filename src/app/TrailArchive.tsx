
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Trail = {
  trail_id: string;
  trail_name: string;
  location: string;
  distance_miles: string;
  elevation_gain_ft: string;
  difficulty: string;
  route_type: string;
  description: string;
  photo_url: string;
};

export default function TrailArchive({ trails }: { trails: Trail[] }) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [routeType, setRouteType] = useState("All");

  const difficulties = useMemo(
    () => [...new Set(trails.map((trail) => trail.difficulty).filter(Boolean))].sort(),
    [trails]
  );

  const routeTypes = useMemo(
    () => [...new Set(trails.map((trail) => trail.route_type).filter(Boolean))].sort(),
    [trails]
  );

  const filteredTrails = trails.filter((trail) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      trail.trail_name.toLowerCase().includes(searchText) ||
      trail.location.toLowerCase().includes(searchText);

    const matchesDifficulty =
      difficulty === "All" || trail.difficulty === difficulty;

    const matchesRouteType =
      routeType === "All" || trail.route_type === routeType;

    return matchesSearch && matchesDifficulty && matchesRouteType;
  });

  return (
    <section id="archive" className="bg-[#e9e1d4] px-5 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#b45c35]">
          Keep exploring
        </p>

        <h2 className="mt-3 text-3xl font-black md:text-4xl">
          The Trail Archive
        </h2>

        <p className="mt-3 text-[#625e54]">
          Every trail we've featured, all in one place.
        </p>

        <div className="mt-8 grid gap-4 rounded-xl bg-[#f9f6f0] p-5 sm:grid-cols-3">
          <div>
            <label htmlFor="trail-search" className="mb-2 block text-sm font-bold">
              Search trails
            </label>
            <input
              id="trail-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Trail name or location"
              className="w-full rounded-lg border border-[#d9d0c1] bg-white px-4 py-3 text-sm outline-none focus:border-[#b45c35]"
            />
          </div>

          <div>
            <label htmlFor="difficulty-filter" className="mb-2 block text-sm font-bold">
              Difficulty
            </label>
            <select
              id="difficulty-filter"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="w-full rounded-lg border border-[#d9d0c1] bg-white px-4 py-3 text-sm outline-none focus:border-[#b45c35]"
            >
              <option value="All">All difficulties</option>
              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="route-filter" className="mb-2 block text-sm font-bold">
              Route type
            </label>
            <select
              id="route-filter"
              value={routeType}
              onChange={(event) => setRouteType(event.target.value)}
              className="w-full rounded-lg border border-[#d9d0c1] bg-white px-4 py-3 text-sm outline-none focus:border-[#b45c35]"
            >
              <option value="All">All route types</option>
              {routeTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold text-[#625e54]">
          Showing {filteredTrails.length} of {trails.length} trails
        </p>

        {filteredTrails.length > 0 ? (
          <div className="mt-6 grid gap-7 md:grid-cols-2">
            {filteredTrails.map((trail) => (
              <Link
                key={trail.trail_id}
                href={`/trails/${trail.trail_id}`}
                className="group overflow-hidden rounded-xl bg-[#f9f6f0] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: trail.photo_url
                      ? `url('${trail.photo_url}')`
                      : "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85')",
                  }}
                />

                <div className="p-6">
                  <p className="text-sm font-semibold text-[#b45c35]">
                    {trail.location}
                  </p>

                  <h3 className="mt-2 text-2xl font-black group-hover:text-[#b45c35]">
                    {trail.trail_name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#625e54]">
                    {trail.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
                    <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                      {trail.distance_miles} miles
                    </span>

                    <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                      {trail.difficulty}
                    </span>

                    {trail.route_type && (
                      <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                        {trail.route_type}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 font-bold text-[#b45c35]">
                    Explore trail →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl bg-[#f9f6f0] p-8 text-center">
            <h3 className="text-xl font-bold">No trails found</h3>
            <p className="mt-2 text-[#625e54]">
              Try changing your search or filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setDifficulty("All");
                setRouteType("All");
              }}
              className="mt-5 rounded-full bg-[#b45c35] px-6 py-3 font-bold text-white hover:bg-[#ce754b]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
