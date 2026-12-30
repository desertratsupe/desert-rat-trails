
import Link from "next/link";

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
  description: string;
  photo_url: string;
  publish_date: string;
  status: string;
};

const API_URL =
  "https://script.google.com/macros/s/AKfycbyq4W8gkIT64iQj1pZ4YgmqaiD9AThP0TdZy4_6h4JWPqd74jQmn2CgDmv-EbVQe3w-/exec";

async function getTrails(): Promise<Trail[]> {
  try {
    const response = await fetch(API_URL, {
      cache: "no-store",
    });

    const data = await response.json();

    if (!data.success || !Array.isArray(data.trails)) return [];

    return data.trails.sort(
      (a: Trail, b: Trail) =>
        new Date(b.publish_date).getTime() -
        new Date(a.publish_date).getTime()
    );
  } catch (error) {
    console.error("Trail loading error:", error);
    return [];
  }
}

export default async function Home() {
  const trails = await getTrails();
  const featuredTrail = trails[0];
  const archivedTrails = trails.slice(1);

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
            <a href="#featured" className="hover:text-[#b45c35]">
              This Week
            </a>
            <a href="#archive" className="hover:text-[#b45c35]">
              Trail Archive
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 sm:pt-14">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#b45c35]">
            Explore Southern Utah
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Discover 50
            <br />
            new trails
            <br />
            <span className="text-[#b45c35]">in and around</span>
            <br />
            St George in 2027.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#625e54]">
            Discover a new trail every week. Earn awesome prizes from
            our sponsors in quarterly giveaways!
          </p>
        </div>

        <section
          id="featured"
          className="mt-14 overflow-hidden rounded-2xl bg-[#292b25] shadow-xl"
        >
          {featuredTrail ? (
            <div className="grid md:grid-cols-2">
              <div
                className="min-h-72 bg-cover bg-center md:min-h-[460px]"
                style={{
                  backgroundImage: featuredTrail.photo_url
                    ? `url('${featuredTrail.photo_url}')`
                    : "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90')",
                }}
              />

              <div className="flex flex-col justify-center p-6 text-white sm:p-8 md:p-12">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e2a477]">
                  Featured Trail
                </p>

                <h2 className="mt-4 break-words text-3xl font-black sm:text-4xl">
                  {featuredTrail.trail_name}
                </h2>

                <p className="mt-2 text-sm text-[#e2a477]">
                  {featuredTrail.location}
                </p>

                <p className="mt-5 leading-relaxed text-[#d5d0c6]">
                  {featuredTrail.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
                  <span className="rounded-full bg-[#41423b] px-4 py-2">
                    {featuredTrail.distance_miles} miles
                  </span>

                  <span className="rounded-full bg-[#41423b] px-4 py-2">
                    {featuredTrail.elevation_gain_ft} ft gain
                  </span>

                  <span className="rounded-full bg-[#41423b] px-4 py-2">
                    {featuredTrail.difficulty}
                  </span>

                  <span className="rounded-full bg-[#41423b] px-4 py-2">
                    {featuredTrail.route_type}
                  </span>
                </div>

                <Link
                  href={`/trails/${featuredTrail.trail_id}`}
                  className="mt-8 inline-block w-fit max-w-full rounded-full bg-[#b45c35] px-7 py-3 font-bold text-white transition hover:bg-[#ce754b]"
                >
                  Explore this trail →
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-8 text-white sm:p-10 md:p-16">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e2a477]">
                Trail of the Week
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Your next adventure awaits.
              </h2>

              <p className="mt-5 text-[#d5d0c6]">
                We're getting the first trail ready. Check back soon!
              </p>
            </div>
          )}
        </section>
      </section>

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

          {archivedTrails.length > 0 ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {archivedTrails.map((trail) => (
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
                        {trail.distance_miles || "—"} miles
                      </span>

                      <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                        {trail.elevation_gain_ft || "—"} ft gain
                      </span>

                      <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                        {trail.difficulty || "—"}
                      </span>

                      <span className="rounded-full bg-[#e9e1d4] px-3 py-2">
                        {trail.route_type || "—"}
                      </span>
                    </div>

                    <p className="mt-5 font-bold text-[#b45c35]">
                      Explore trail →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-xl bg-[#f9f6f0] p-6 text-[#625e54]">
              More trails are coming! Check back each week for a new
              Southern Utah adventure.
            </p>
          )}
        </div>
      </section>

      <footer className="bg-[#292b25] px-5 py-10 text-center text-sm text-[#d5d0c6] sm:px-6">
        <p className="font-bold tracking-wide text-white">
          50 RAD TRAILS IN AND AROUND ST GEORGE
        </p>

        <p className="mt-2">
          Get outside. Explore Southern Utah.
        </p>

        <p className="mt-5 text-xs">
          A project by The Desert Rat · St. George, Utah
        </p>
      </footer>
    </main>
  );
}
