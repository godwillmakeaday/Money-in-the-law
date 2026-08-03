import type { Metadata } from "next";
import { DeskPage } from "@/components/desk-page";

export const metadata: Metadata = { title: "Reports and Research", description: "Evidence-led inquiry into the structure and future of the legal economy.", alternates: { canonical: "/reports" } };
export default function ReportsPage() { return <DeskPage desk="reports" />; }
