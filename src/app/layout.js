
import "./globals.css";

export const metadata = {
  title: "SmartStudy - AI Study Planner",
  description:
    "An AI-powered student study planner to organize assignments, track deadlines and generate personalized study schedules.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
