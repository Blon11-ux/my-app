import "./globals.css";
import DailyKanji from "./DailyKanji";

export const metadata = {
  title: "勉強トラッカー",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <DailyKanji />
        {children}
      </body>
    </html>
  );
}