import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Piece MMORPG - Become the Pirate King",
  description: "Embark on an epic 3D multiplayer adventure inspired by One Piece. Choose your Devil Fruit, explore islands, fight enemies, and become the Pirate King!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
