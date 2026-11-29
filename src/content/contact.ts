/*
 * CONTACT page (/contact): the "What's your Project?" form.
 * Written in English; Portuguese in src/content/pt.ts (like the main page).
 *
 * The form does not need a server: "Send" opens WhatsApp (or the e-mail) with
 * everything the visitor filled in already written as the message.
 * Number / e-mail: WHATSAPP and EMAIL in src/components/about/ContactButton.tsx.
 */
export const CONTACT = {
  label: "[ Contact ]",
  role: "Senior Motion Designer",
  /** Big title; the last line is red. */
  title: ["What's your", "Project?"],
  intro:
    "Tell me about your broadcast package, motion branding, campaign or animated vignette. I'll get back to you soon.",
  back: "Back to portfolio",
  rows: {
    email: "E-mail",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    time: "Local time",
    city: "Rio de Janeiro",
  },
  form: {
    name: "01. Name",
    namePh: "Your name",
    email: "02. E-mail",
    emailPh: "you@company.com",
    company: "03. Company / Brand",
    companyPh: "Company or channel name",
    type: "04. What are you looking for?",
    types: ["Motion Branding", "Broadcast package", "Custom vignette", "Ads campaign", "Other / Not sure yet"],
    message: "05. Tell me about the project",
    messagePh: "What do you have in mind? Deadline, formats, references…",
    send: "Send on WhatsApp",
    sendMail: "Send by e-mail",
    note: "Opens WhatsApp or your e-mail with the message ready to send.",
  },
  /** Lines of the message that opens in WhatsApp / e-mail. */
  message: {
    hello: "Hi Miguel! I'd like to talk about a project.",
    name: "Name",
    email: "E-mail",
    company: "Company",
    type: "Looking for",
    about: "Project",
    subject: "Project inquiry",
  },
};
