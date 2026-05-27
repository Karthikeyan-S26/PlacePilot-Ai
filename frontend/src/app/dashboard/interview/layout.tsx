// src/app/dashboard/interview/layout.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Interview | PlacePilot AI",
  description: "Engage in simulated AI interview practice rounds with continuous voice speech evaluations.",
};

export default function InterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
