import "./globals.css";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display", weight: ["500", "800"] });
const body = Newsreader({ subsets: ["latin"], variable: "--body" });

export const metadata = {
  title: "Saimon Sakib Shoishob — Marketing & Data Portfolio",
  description: "Dashboards, analysis and marketing work by Saimon Sakib Shoishob, MIS at the University of Dhaka.",
  other: { "color-scheme": "dark" },
};
export const viewport = { themeColor: "#131314" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
