import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "中医智能病历助手",
  description: "拍照上传处方，智能识别药材",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}