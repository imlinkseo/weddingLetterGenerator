import type { Metadata } from "next";
import pretendard from "@/fonts/pretendard";
import "./globals.css";
import { Header, Footer } from "@/components/ui";
import { BodyContainer, MainContainer } from "@/components/layout/container";

export const metadata: Metadata = {
  title: "mindSender",
  description: "send your mind",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pretendard.variable}`}>
      <BodyContainer>
        <Header />
        <MainContainer>{children}</MainContainer>
        <Footer />
      </BodyContainer>
    </html>
  );
}
