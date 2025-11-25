"use client";

import { useEffect, useState } from "react";
import ResultCard from "@/components/ResultCard";

export default function ResultsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/assessments").then(r => r.json()).then(setData);
  }, []);

  if (!data) return <div>No result found.</div>;

  return <ResultCard assessment={data} />;
}
