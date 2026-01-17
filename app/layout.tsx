// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Cinemad",
  description: "Movie discovery app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}
