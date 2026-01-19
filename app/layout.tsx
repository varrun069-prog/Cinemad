import "./globals.css";

export const metadata = {
  title: "Cinemad",
  description: "Your Movie Universe",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
