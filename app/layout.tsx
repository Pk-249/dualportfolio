import "./globals.css";

export const metadata = {
  title: "Dual Portfolio | Developer & Trader",
  description:
    "Explore my digital work, development projects and financial markets journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}