import { CssBaseline, Container } from "@mui/material";
import "./globals.css";

export const metadata = {
  title: "RIASEC Assessment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CssBaseline />
        <Container maxWidth="md" sx={{ py: 4 }}>
          {children}
        </Container>
      </body>
    </html>
  );
}
