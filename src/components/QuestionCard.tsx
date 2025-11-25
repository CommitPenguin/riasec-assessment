"use client";

import { Card, CardContent, Typography, RadioGroup, FormControlLabel, Radio } from "@mui/material";

export default function QuestionCard({ index, question, value, onChange }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography mb={2}>{question}</Typography>
        <RadioGroup
          row
          value={value}
          onChange={(e) => onChange(index, Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <FormControlLabel key={n} value={n} control={<Radio />} label={n} />
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
