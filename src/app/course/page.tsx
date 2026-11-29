import type { Metadata } from "next";
import Course from "@/components/course/Course";
import { LangProvider } from "@/lib/i18n";
import WhatsAppFab from "@/components/whatsapp/WhatsAppFab";

export const metadata: Metadata = {
  title: "Motion Pro — Curso de After Effects | Miguel Dario",
  description:
    "MOTION PRO: 15 aulas em 3 módulos para dominar o After Effects e se destacar no mercado de Motion. Com Miguel Dario (@dario.motion).",
};

export default function CoursePage() {
  // The course is written in Portuguese: PT is its default language.
  return (
    <LangProvider source="pt">
      <Course />
      <WhatsAppFab accent="#c750ff" text="Olá! Vim pelo site e quero saber mais sobre o curso Motion Pro." />
    </LangProvider>
  );
}
