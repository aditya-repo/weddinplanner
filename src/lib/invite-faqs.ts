import { formatInr } from "@/lib/invite-links";
import { invitePrice, type InviteTemplateData } from "@/lib/invites";

export type InviteFaq = { question: string; answer: string };

/** Shown on /e-invites and repeated word for word in its FAQPage data. */
export function inviteHubFaqs(templates: InviteTemplateData[]): InviteFaq[] {
  const prices = templates.map(invitePrice).filter((p): p is number => !!p);
  return [
    {
      question: "Can I send a wedding invitation video on WhatsApp?",
      answer:
        "Yes. Every design is a vertical 9:16 MP4 made for phone screens, so you can send it in WhatsApp chats and family groups or post it as a status. For the sharpest picture, send it as a document.",
    },
    ...(prices.length
      ? [{ question: "How much does a wedding invitation video cost?", answer: `Designs start at ${formatInr(Math.min(...prices))}. The current price is shown on the page of each design.` }]
      : []),
    {
      question: "Can I get the invitation in Hindi or English?",
      answer:
        "Yes. There are samples in both Hindi and English, some designs also have samples in other Indian languages such as Tamil, Bengali and Marathi, and the text language is one of the things you can change on any design.",
    },
    {
      question: "What can I change in a design?",
      answer:
        "The couple's names, wedding date, venue, events and timings, family names, the music and the language of the text. Each design page lists everything that can be changed.",
    },
    {
      question: "How do I order an e-invite?",
      answer:
        "Open a design, watch the full sample and press the WhatsApp button. It starts a message to us with the template ID, and you add your wedding details to it.",
    },
  ];
}
