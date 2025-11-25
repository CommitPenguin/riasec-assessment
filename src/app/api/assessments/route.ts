import { NextResponse } from "next/server";

let storedAssessment: any = null;

export async function GET() {
  return NextResponse.json(storedAssessment);
}

export async function POST(req: Request) {
  const { answers } = await req.json();

  const mapping = [
    "R","R","R",
    "I","I","I",
    "A","A","A",
    "S","S","S",
    "E","E","E",
    "C","C","C",
  ];

  const result: Record<string, number> = {
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0
  };

  answers.forEach((val: number, i: number) => {
    result[mapping[i]] += val;
  });

  storedAssessment = {
    id: Date.now(),
    answers,
    result,
  };

  return NextResponse.json(storedAssessment);
}

export async function DELETE() {
  storedAssessment = null;
  return NextResponse.json({ success: true });
}
