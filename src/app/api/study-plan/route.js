
export async function POST(request) {
  try {
    const { subjects, hours, examDate, topics } =
      await request.json();

    if (!subjects?.trim() || !topics?.trim() || !examDate) {
      return Response.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const prompt = `
      You are an expert student study planner.

      Create a realistic and easy-to-follow study timetable.

      Subjects: ${subjects}
      Topics to complete: ${topics}
      Available study hours per day: ${hours}
      Exam date: ${examDate}

      Requirements:
      1. Divide topics into daily study sessions.
      2. Include short breaks.
      3. Prioritize difficult subjects.
      4. Include revision sessions.
      5. Keep the timetable within the available study hours.
      6. Present the answer in a clear day-wise format.
      7. Do not assume the student has unlimited time.
    `;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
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
        {
          error: data.error?.message || "Gemini API request failed.",
        },
        { status: response.status }
      );
    }

    const plan =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("\n")
        .trim();

    if (!plan) {
      return Response.json(
        { error: "Gemini did not return a study plan. Try again." },
        { status: 502 }
      );
    }

    return Response.json({ plan });
  } catch (error) {
    return Response.json(
      { error: "Something went wrong while generating your study plan." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { subjects, hours, examDate, topics } =
      await request.json();

    if (!subjects?.trim() || !topics?.trim() || !examDate) {
      return Response.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const prompt = `
      You are an expert student study planner.

      Create a realistic and easy-to-follow study timetable.

      Subjects: ${subjects}
      Topics to complete: ${topics}
      Available study hours per day: ${hours}
      Exam date: ${examDate}

      Requirements:
      1. Divide topics into daily study sessions.
      2. Include short breaks.
      3. Prioritize difficult subjects.
      4. Include revision sessions.
      5. Keep the timetable within the available study hours.
      6. Present the answer in a clear day-wise format.
      7. Do not assume the student has unlimited time.
    `;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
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
        {
          error: data.error?.message || "Gemini API request failed.",
        },
        { status: response.status }
      );
    }

    const plan =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("\n")
        .trim();

    if (!plan) {
      return Response.json(
        { error: "Gemini did not return a study plan. Try again." },
        { status: 502 }
      );
    }

    return Response.json({ plan });
  } catch (error) {
    return Response.json(
      { error: "Something went wrong while generating your study plan." },
      { status: 500 }
    );
  }
}
