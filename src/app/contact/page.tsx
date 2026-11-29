import type { Metadata } from "next";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "What's your Project? — Miguel Dario",
  description: "Tell Miguel Dario about your broadcast package, sports graphics, motion branding or campaign.",
};

export default function ContactPage() {
  return <Contact />;
}
