
export async function POST(request) {
  try {
    const { subjects, hours, examDate, topics } =
      await request.json();

    if (!subjects?.trim() || !topics?.trim() || !examDate) {
      return Response.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const prompt = `
      Create a personalized student study timetable.

      Subjects: ${subjects}
      Topics: ${topics}
      Hours per day: ${hours}
      Exam date: ${examDate}

      Include daily sessions, breaks, revision
      and prioritize difficult subjects.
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
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "Gemini API failed." },
        { status: response.status }
      );
    }

    const plan = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!plan) {
      return Response.json(
        { error: "No study plan generated." },
        { status: 502 }
      );
    }

    return Response.json({ plan });

  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
