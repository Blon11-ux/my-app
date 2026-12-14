import "./globals.css";
import DailyKanji from "./DailyKanji";

export const metadata = {
  title: "Study Tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DailyKanji />
        {children}
      </body>
    </html>
  );
}