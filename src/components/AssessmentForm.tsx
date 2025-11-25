"use client";

import { useState } from "react";
import { Box, Button, Typography, LinearProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import QuestionCard from "./QuestionCard";

const questions = [
  "I enjoy working with tools.",
  "I like fixing things.",
  "I enjoy outdoor manual tasks.",
  "I enjoy analyzing problems.",
  "I like doing research.",
  "I enjoy understanding systems.",
  "I enjoy creative activities.",
  "I like expressing myself.",
  "I enjoy creating art.",
  "I enjoy helping others.",
  "I like teaching.",
  "I enjoy working with groups.",
  "I enjoy persuading others.",
  "I like leading projects.",
  "I enjoy competition.",
  "I enjoy organizing tasks.",
  "I like working with data.",
  "I enjoy structured routines.",
];

export default function AssessmentForm() {
  const router = useRouter();
  const [answers, setAnswers] = useState(Array(18).fill(0));

  const setAnswer = (i: number, val: number) => {
    const next = [...answers];
    next[i] = val;
    setAnswers(next);
  };

  const submit = async () => {
    await fetch("/api/assessments", {
      method: "POST",
      body: JSON.stringify({ answers }),
    });

    router.push("/results");
  };

  const completed = answers.filter((v) => v > 0).length;
  const progress = (completed / answers.length) * 100;

  return (
    <Box>
      <Typography variant="h4" mb={3}>Assessment</Typography>

      <LinearProgress variant="determinate" value={progress} sx={{ mb: 4 }} />

      {questions.map((q, i) => (
        <QuestionCard
          key={i}
          index={i}
          question={q}
          value={answers[i]}
          onChange={setAnswer}
        />
      ))}

      <Box textAlign="center" mt={3}>
        <Button variant="contained" disabled={progress < 100} onClick={submit}>
          Submit
        </Button>
      </Box>
    </Box>
  );
}
