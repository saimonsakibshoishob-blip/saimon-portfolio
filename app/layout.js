
import "./globals.css";

export const metadata = {
  title: "Saimon Sakib Shoishob — Marketing & Data Portfolio",
  description: "Dashboards, analysis and marketing work by Saimon Sakib Shoishob, MIS at the University of Dhaka.",
  other: { "color-scheme": "dark" },
};

export const viewport = { themeColor: "#131314" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
