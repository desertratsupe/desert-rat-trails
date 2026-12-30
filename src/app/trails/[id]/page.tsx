
import Link from "next/link";
import { notFound } from "next/navigation";
import TrailCompletionForm from "./TrailCompletionForm";

export const instant = false;

type Trail = {
  trail_id: string;
  trail_name: string;
  location: string;
  distance_miles: string;
  elevation_gain_ft: string;
  difficulty: string;
  route_type: string;
  trailhead_url: string;
  route_file: string;
  description: string;
  photo_url: string;
  publish_date: string;
  status: string;
};

const API_URL =
  "https://script.google.com/macros/s/AKfycbyq4W8gkIT64iQj1pZ4YgmqaiD9AThP0TdZy4_6h4JWPqd74jQmn2CgDmv-EbVQe3w-/exec";

async function getTrail(id: string): Promise<Trail | null> {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    const data = await response.json();

    if (!data.success || !Array.isArray(data.trails)) {
      return null;
    }

    return (
      data.trails.find(
        (trail: Trail) => String(trail.trail_id) === String(id)
      ) || null
    );
  } catch (error) {
    console.error("Unable to load trail:", error);
    return null;
  }
}

export default async function TrailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trail = await getTrail(id);

  if (!trail) {
    notFound();
  }

  const image =
    trail.photo_url ||
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90";

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f5f0e7] text-[#292b25]">
      <header className="border-b border-[#d9d0c1]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-4 px-5 py-4 sm:px-6">
          <Link href="/" className="flex max-w-full items-center gap-5">
            <img
              src="/desert-rat-logo.webp"
              alt="The Desert Rat logo"
              className="h-28 w-28 shrink-0 object-contain sm:h-36 sm:w-36"
            />

            <span className="text-base font-black leading-tight tracking-tight sm:text-2xl">
              50 RAD TRAILS
              <span className="block text-[#b45c35]">
                IN AND AROUND ST GEORGE
              </span>
            </span>
          </Link>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/#featured" className="hover:text-[#b45c35]">
              This Week
            </Link>
            <Link href="/#archive" className="hover:text-[#b45c35]">
              Trail Archive
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="text-sm font-bold text-[#b45c35] hover:underline"
        >
          ← Back to all trails
        </Link>

        <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-[#b45c35]">
          The Desert Rat Trail Project
        </p>

        <h1 className="mt-3 break-words text-4xl font-black leading-tight md:text-6xl">
          {trail.trail_name}
        </h1>

        <p className="mt-4 text-lg text-[#625e54]">
          {trail.location}
        </p>

        <div
          className="mt-8 h-64 w-full rounded-2xl bg-cover bg-center shadow-lg sm:h-80 md:h-[480px]"
          style={{ backgroundImage: `url('${image}')` }}
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#e9e1d4] p-4">
            <p className="text-2xl font-black">
              {trail.distance_miles || "—"}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#625e54]">
              MILES
            </p>
          </div>

          <div className="rounded-xl bg-[#e9e1d4] p-4">
            <p className="text-2xl font-black">
              {trail.elevation_gain_ft || "—"}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#625e54]">
              FEET GAIN
            </p>
          </div>

          <div className="rounded-xl bg-[#e9e1d4] p-4">
            <p className="text-lg font-black sm:text-xl">
              {trail.difficulty || "—"}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#625e54]">
              DIFFICULTY
            </p>
          </div>

          <div className="rounded-xl bg-[#e9e1d4] p-4">
            <p className="text-lg font-black sm:text-xl">
              {trail.route_type || "—"}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#625e54]">
              ROUTE TYPE
            </p>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-black">
            About this trail
          </h2>

          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[#625e54] sm:text-lg">
            {trail.description}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-black">
            Find your way
          </h2>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {trail.trailhead_url && (
              <a
                href={trail.trailhead_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#b45c35] px-7 py-4 text-center font-bold text-white transition hover:bg-[#ce754b]"
              >
                Get directions to the trailhead →
              </a>
            )}

            {trail.route_file && (
              <a
                href={trail.route_file}
                download
                className="inline-flex items-center justify-center rounded-full border-2 border-[#292b25] px-7 py-4 text-center font-bold text-[#292b25] transition hover:bg-[#e9e1d4]"
              >
                ↓ Download GPX route
              </a>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#625e54]">
            Download the GPX file to use with your Garmin GPS,
            AllTrails, or another compatible navigation app.
          </p>
        </section>

        <TrailCompletionForm
          trailId={trail.trail_id}
          trailName={trail.trail_name}
        />
      </section>

      <footer className="bg-[#292b25] px-5 py-10 text-center text-sm text-[#d5d0c6] sm:px-6">
        <p className="font-bold text-white">
          50 RAD TRAILS IN AND AROUND ST GEORGE
        </p>

        <p className="mt-2">
          A project by The Desert Rat · St. George, Utah
        </p>
      </footer>
    </main>
  );
}
