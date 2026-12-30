
const API_URL =
  "https://script.google.com/macros/s/AKfycbyq4W8gkIT64iQj1pZ4YgmqaiD9AThP0TdZy4_6h4JWPqd74jQmn2CgDmv-EbVQe3w-/exec";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const params = new URLSearchParams({
      trail_id: String(body.trail_id || ""),
      trail_name: String(body.trail_name || ""),
      email: String(body.email || ""),
      completed: String(body.completed || ""),
      comments: String(body.comments || ""),
    });

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
      cache: "no-store",
    });

    const result = await response.json();

    return Response.json(result, {
      status: response.ok ? 200 : 502,
    });
  } catch (error) {
    console.error("Submission error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to submit your response. Please try again.",
      },
      { status: 500 }
    );
  }
}
