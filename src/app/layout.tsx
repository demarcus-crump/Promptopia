import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Promptopia | Where Prompts Transcend",
  description: "Transform vague ideas into crystalline, multi-model-ready prompts. The first Awwwards-caliber Prompt Engineering IDE.",
  keywords: ["prompt engineering", "AI", "LLM", "GPT-4", "Claude", "prompt optimizer"],
  authors: [{ name: "Promptopia" }],
  openGraph: {
    title: "Promptopia | Where Prompts Transcend",
    description: "Transform vague ideas into crystalline, multi-model-ready prompts.",
    type: "website",
  },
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
