
export async function POST(request) {
  try {
    const { subjects, hours, examDate, topics } =
      await request.json();

    // Validate inputs
    if (
      !subjects?.trim() ||
      !topics?.trim() ||
      !examDate ||
      !hours
    ) {
      return Response.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    }

    // Get Gemini API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is missing. Check .env.local." },
        { status: 500 }
      );
    }

    // Create study plan prompt
    const prompt = `
You are an expert student study planner.

Create a realistic and personalized study timetable.

Subjects: ${subjects}
Topics to complete: ${topics}
Available study hours per day: ${hours}
Exam date: ${examDate}

Requirements:
1. Divide topics into daily study sessions.
2. Include short breaks.
3. Prioritize difficult subjects.
4. Include revision sessions.
5. Keep the timetable within available study hours.
6. Present the answer in a clear day-wise format.
7. Include practical study tips.
8. Do not assume unlimited study time.
`;

    // Connect to Google Gemini API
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

    // Handle API errors
    if (!response.ok) {
      console.error("Gemini API Error:", data);

      return Response.json(
        {
          error:
            data.error?.message || "Gemini API request failed.",
        },
        { status: response.status }
      );
    }

    // Extract AI-generated study plan
    const plan = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!plan) {
      return Response.json(
        { error: "Gemini did not generate a study plan." },
        { status: 502 }
      );
    }

    return Response.json({ plan });

  } catch (error) {
    console.error("Study Plan Error:", error);

    return Response.json(
      { error: "Unable to connect to Gemini. Please try again." },
      { status: 500 }
    );
  }
}
