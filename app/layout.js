import "./globals.css";

export const metadata = {
  title: "البقرة — أم الحضارات",
  description: "رحلة عبر آلاف السنين مع أكثر الحيوانات تأثيراً في تاريخ البشرية",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
      </body>
    </html>
  );
}
