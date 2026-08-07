import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin", "vietnamese"],
});

export const metadata = {
  title: "Lý Mập Food - Sữa Đậu Nành & Đồ Ăn Vặt Healthy",
  description: "Lý Mập Food chuyên cung cấp sữa đậu nành mix vị, sữa bắp, cơm cháy chà bông và các set đồ ăn healthy tại Trảng Dài, Biên Hòa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={quicksand.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
