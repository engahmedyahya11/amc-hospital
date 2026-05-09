import type { Metadata } from "next";
import { ConfigProvider } from "antd";
import { amcTheme } from "./theme";
import "./globals.css";
import "antd/dist/reset.css";

export const metadata: Metadata = {
  title: "AMC Hospital, Red Sea",
  description: "AMC Hospital website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider theme={amcTheme}>{children}</ConfigProvider>
      </body>
    </html>
  );
}