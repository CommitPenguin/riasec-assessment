"use client";

import { Button, Typography, Box } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <Box textAlign="center">
      <Typography variant="h3" mb={3}>RIASEC Assessment</Typography>
      <Typography mb={3}>Discover your personality type.</Typography>
      <Button variant="contained" onClick={() => router.push("/assessment")}>Start</Button>
    </Box>
  );
}
