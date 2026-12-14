import "./globals.css";
export const metadata = {
  title: "الجواعدة تك للبرمجيات",
  description: "حلول تقنية لمستقبل أفضل"
};
export default function RootLayout({ children }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
