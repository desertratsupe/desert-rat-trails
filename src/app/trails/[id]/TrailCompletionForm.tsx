
"use client";

import { useState } from "react";

type Props = {
  trailId: string;
  trailName: string;
};

export default function TrailCompletionForm({
  trailId,
  trailName,
}: Props) {
  const [email, setEmail] = useState("");
  const [completed, setCompleted] = useState("");
  const [comments, setComments] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setMessage("");
    setIsSuccess(false);
    setIsSubmitting(true);

    try {
      const formData = new FormData(form);
      const website = String(formData.get("website") || "");

      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          trail_id: trailId,
          trail_name: trailName,
          email,
          completed,
          comments,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Something went wrong. Please try again."
        );
      }

      setIsSuccess(true);
      setMessage(
        result.message || "Thanks! Your submission has been recorded."
      );

      setEmail("");
      setCompleted("");
      setComments("");
      form.reset();

    } catch (error) {
      setIsSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your response. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mt-16 w-full min-w-0 overflow-hidden rounded-2xl bg-[#292b25] p-6 text-white md:p-12">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e2a477]">
        The Desert Rat Trail Project
      </p>

      <h2 className="mt-3 text-3xl font-black md:text-4xl">
        Log Your Adventure
      </h2>

      <p className="mt-4 max-w-2xl leading-relaxed text-[#d5d0c6]">
        Did you get out and explore this trail? Let us know! Your
        submissions help us follow the progress of the 50 Rad Trails
        project and help make our quarterly sponsor giveaways possible.
      </p>

      <div className="mt-6 rounded-xl border border-[#68685f] bg-[#41423b] p-5">
        <p className="font-bold text-[#e2a477]">
          Earn a chance at awesome prizes!
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#e5e0d7]">
          Complete trails and submit your reports to participate in
          our quarterly giveaways from The Desert Rat and our sponsors.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 min-w-0 space-y-6">
        <div
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-bold">
            Your email address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full min-w-0 rounded-lg border border-[#68685f] bg-[#41423b] px-4 py-3 text-white placeholder:text-[#aaa69d] outline-none focus:border-[#e2a477]"
          />
          <p className="mt-2 text-xs text-[#bdb9af]">
            One submission per email address per trail.
          </p>
        </div>

        <fieldset>
          <legend className="mb-3 text-sm font-bold">
            Have you completed this trail?
          </legend>

          <div className="flex flex-wrap gap-6">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="completed"
                value="Yes"
                required
                checked={completed === "Yes"}
                onChange={() => setCompleted("Yes")}
                className="h-4 w-4 accent-[#b45c35]"
              />
              Yes, I completed it!
            </label>

            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="completed"
                value="No"
                checked={completed === "No"}
                onChange={() => setCompleted("No")}
                className="h-4 w-4 accent-[#b45c35]"
              />
              Not yet
            </label>
          </div>
        </fieldset>

        <div>
          <label htmlFor="comments" className="mb-2 block text-sm font-bold">
            Tell us about your adventure
            <span className="ml-2 font-normal text-[#aaa69d]">
              (optional)
            </span>
          </label>
          <textarea
            id="comments"
            rows={4}
            value={comments}
            onChange={(event) => setComments(event.target.value)}
            placeholder="How was the trail? Anything other hikers should know? Share your experience!"
            className="w-full min-w-0 rounded-lg border border-[#68685f] bg-[#41423b] px-4 py-3 text-white placeholder:text-[#aaa69d] outline-none focus:border-[#e2a477]"
          />
        </div>

        {message && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-lg p-4 text-sm leading-relaxed ${
              isSuccess
                ? "border border-[#66856a] bg-[#354b37] text-white"
                : "border border-[#a36b5c] bg-[#613b32] text-white"
            }`}
          >
            <p className="font-bold">
              {isSuccess ? "Adventure logged!" : "Submission issue"}
            </p>
            <p className="mt-1">{message}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-[#b45c35] px-8 py-4 font-bold text-white transition hover:bg-[#ce754b] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit My Trail Report"}
        </button>
      </form>
    </section>
  );
}
