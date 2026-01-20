import "./global.css"; // Pastikan menggunakan ./ karena file ada di folder yang sama
import "leaflet/dist/leaflet.css"; // Impor CSS Leaflet secara global
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Peta Lokasi Kampus BINUS",
  description: "Website interaktif menampilkan seluruh lokasi kampus BINUS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
