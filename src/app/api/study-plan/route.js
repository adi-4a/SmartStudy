
export async function POST(request) {
  try {
    // Get details entered by the student
    const { subjects, hours, examDate, topics } =
      await request.json();

    // Validate input fields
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

    // Create the AI study plan prompt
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
7. Include practical study tips.
8. Do not assume the student has unlimited time.
`;

    // Connect to local Ollama AI
    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama3.2:latest",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          stream: false,
        }),
      }
    );

    // Read Ollama response
    const data = await response.json();

    // Handle API errors
    if (!response.ok) {
      return Response.json(
        {
          error: data.error || "Ollama API request failed.",
        },
        { status: response.status }
      );
    }

    // Extract generated study plan
    const plan = data.message?.content?.trim();

    if (!plan) {
      return Response.json(
        {
          error: "Ollama did not generate a study plan. Please try again.",
        },
        { status: 502 }
      );
    }

    // Return generated plan to frontend
    return Response.json({ plan });

  } catch (error) {
    console.error("Study Plan Error:", error);

    return Response.json(
      {
        error:
          "Unable to connect to Ollama. Make sure Ollama is running on your laptop.",
      },
      { status: 500 }
    );
  }
}

