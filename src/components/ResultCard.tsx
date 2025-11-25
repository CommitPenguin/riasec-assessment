"use client";

import { Card, CardContent, Typography } from "@mui/material";

const descriptions = {
  R: "Realistic – hands-on, practical, mechanical.",
  I: "Investigative – analytical, scientific, curious.",
  A: "Artistic – creative, expressive, imaginative.",
  S: "Social – helpful, cooperative, empathetic.",
  E: "Enterprising – leadership, persuasion, business.",
  C: "Conventional – organized, detail-oriented, structured.",
};

export default function ResultCard({ assessment }) {
  const sorted = Object.entries(assessment.result).sort((a, b) => b[1] - a[1]);

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" mb={3}>Your RIASEC Results</Typography>

        {sorted.map(([k, score]) => (
          <div key={k} style={{ marginBottom: 16 }}>
            <Typography variant="h6">{k}: {score}</Typography>
            <Typography variant="body2">{descriptions[k]}</Typography>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
