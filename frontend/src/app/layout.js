
import "./globals.css";
import ThemeProvider from "../theme/ThemeProvider";

export const metadata = {
  title: "NGO Analytics Dashboard",
  description:
    "Analytics dashboard for monitoring rural education programmes, student enrollments, attendance and volunteer activities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
