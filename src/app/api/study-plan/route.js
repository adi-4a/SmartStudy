export async function POST(request) {
  try {
    const { subjects, topics, hours, examDate } =
      await request.json();

    if (
      typeof subjects !== "string" ||
      typeof topics !== "string" ||
      !subjects.trim() ||
      !topics.trim() ||
      !examDate ||
      !Number.isFinite(Number(hours)) ||
      Number(hours) < 1 ||
      Number(hours) > 8
    ) {
      return Response.json(
        {
          error:
            "The Mentat cannot calculate the path. Fill every field with valid details, traveler.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        {
          error:
            "The spice is missing: Gemini API key not found. Check your environment variables.",
        },
        { status: 500 }
      );
    }

    const prompt = `
You are the Mentat of Arrakis, a human computer of the desert and the
keeper of the Arrakis Almanac, an ancient study planner. You advise
students as if they were a Fremen preparing for a great crossing:
calm, wise, precise, and quietly encouraging. Use Dune-inspired
language (sand, spice, sietch, water discipline, the long crossing),
but never let the theme make the plan unclear or unrealistic.

Forge a realistic, personalized study timetable for the traveler.

Fields of study (subjects): ${subjects}
Terrain to cross (topics): ${topics}
Hours of spice (study time) available per day: ${hours}
The day of the great trial (exam date): ${examDate}

Requirements:
1. Chart a day-by-day timetable, "The Crossing", from today until the exam.
2. Divide topics into manageable sessions, "dunes" the traveler can cross one at a time.
3. Give the most difficult topics the most time, as the deepest desert is crossed first.
4. Include short breaks, "rest at the sietch", to conserve water (energy).
5. Include revision and practice questions, "sparring with the Sardaukar".
6. Respect the daily study hours strictly. Never exceed them.
7. Include a final revision, "The Final Reckoning", before the exam.
8. End with practical study tips under the heading "Desert Wisdom".
9. Avoid unrealistic schedules. A Fremen who wastes water does not survive.

Use clear headings and readable formatting. Keep real dates, times and
durations easy to read, and add themed flavor only in headings and
short phrases.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(60000),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini error:", data);

      return Response.json(
        {
          error:
            data.error?.message ||
            "A sandstorm blocked the Gemini API request.",
        },
        { status: response.status }
      );
    }

    const plan = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!plan) {
      return Response.json(
        { error: "The Mentat fell silent. No study plan was generated." },
        { status: 502 }
      );
    }

    return Response.json({ plan });

  } catch (error) {
    console.error("Arrakis Almanac Error:", error);

    return Response.json(
      {
        error:
          error.name === "TimeoutError"
            ? "The sandstorm lasted too long. The request timed out, so try again."
            : "Unable to reach the Mentat. The connection to Gemini was lost in the desert.",
      },
      { status: 500 }
    );
  }
}