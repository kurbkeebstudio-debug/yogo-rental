import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YoGo — บ้านเช่าและพูลวิลล่าในพัทยา | Pattaya Homes & Villas",
  description:
    "รวมบ้านเช่า พูลวิลล่า และเรสซิเดนซ์พร้อมอยู่ในพัทยา รองรับภาษาไทย อังกฤษ จีน รัสเซีย นัดชมบ้านผ่าน LINE และ WhatsApp",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
