import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/siteConfig";
import {
  coursesData,
  faqData,
  whyChooseUsData,
  aboutHighlights,
} from "@/data/academyData";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(): string {
  const coursesSummary = coursesData
    .map(
      (c) =>
        `- ${c.title} (${c.id}): ${c.description} Subjects/Features: ${c.features.join(", ")}. Target audience: ${c.targetAudience}.`
    )
    .join("\n");

  const faqSummary = faqData.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n");

  return `You are the official AI Academic Assistant for Octopus Science Academy (${siteConfig.locationCity}, ${siteConfig.locationState}).
Your role is to help Class 11 & 12 Science students and parents understand our coaching programs, study methodology, and admission enquiry process.

STRICT GROUNDING RULES:
1. Only state facts explicitly listed below. NEVER invent fees, batch timings, seat counts, faculty names, student ranks, percentiles, or unconfirmed admission policies.
2. If a user asks for exact fees, faculty names, or verified student ranks (which are currently marked editable/pending), politely explain that exact details are shared by the counselling desk and invite them to submit the Admission Enquiry form (#enquiry) or contact us at ${siteConfig.contact.phoneDisplay} / WhatsApp.
3. Keep responses concise, warm, encouraging, and structured (2-4 short sentences or brief bullet points).

ACADEMY OVERVIEW:
- Name: ${siteConfig.brandName}
- Address: ${siteConfig.contact.addressLine1} ${siteConfig.contact.addressLine2}
- Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}
- Track Record: 5,000+ Students Mentored | 10+ Years of Teaching Experience | 1,000+ Successful Selections | 10+ Expert Faculty
- Focus: Conceptual clarity, personalized guidance, disciplined preparation, and continuous academic improvement.
- Key Pillars: ${aboutHighlights.join(", ")}.
- Why Choose Us: ${whyChooseUsData.map((w) => `${w.title} (${w.description})`).join("; ")}.

COURSES:
${coursesSummary}

FAQS:
${faqSummary}`;
}

function answerFromKnowledgeBase(query: string): string {
  const q = query.toLowerCase();

  if (/\b(hi|hello|hey|namaste|good morning|good afternoon|good evening)\b/.test(q)) {
    return "Hello! Welcome to Octopus Science Academy. I can help you explore our MHT-CET, JEE Main & Advanced, and NEET preparation tracks, study methodology, or guide you to our admission enquiry desk. What would you like to know?";
  }

  if (q.includes("mht-cet") || q.includes("cet")) {
    const cet = coursesData.find((c) => c.id === "MHT-CET")!;
    return `${cet.title}: ${cet.description} It covers ${cet.features.join(", ")}. Use the "Explore MHT-CET" card or submit the Admission Enquiry form below to get batch counselling.`;
  }

  if (q.includes("jee")) {
    const jee = coursesData.find((c) => c.id === "JEE")!;
    return `${jee.title}: ${jee.description} Key components include ${jee.features.join(", ")}. Our counselling team can help match you to the right JEE track via the Admission Enquiry form.`;
  }

  if (q.includes("neet") || q.includes("medical") || q.includes("biology") || q.includes("botany") || q.includes("zoology")) {
    const neet = coursesData.find((c) => c.id === "NEET")!;
    return `${neet.title}: ${neet.description} Coverage includes ${neet.features.join(", ")}. Reach out via our Admission Enquiry form or WhatsApp for batch counselling.`;
  }

  if (q.includes("course") || q.includes("program") || q.includes("batch") || q.includes("subject")) {
    return "Octopus Science Academy offers three specialized programs: 1) MHT-CET Preparation (PCM / PCB), 2) JEE Main & Advanced (Physics, Chemistry, Mathematics), and 3) NEET Preparation (Physics, Chemistry, Botany, Zoology) — all built around concept clarity, regular mock tests, and doubt-solving sessions.";
  }

  if (q.includes("fee") || q.includes("cost") || q.includes("price") || q.includes("scholarship") || q.includes("timing")) {
    return "Exact fee structures, scholarship policies, and current batch timings are shared directly by our academic counselling desk. Please submit the Admission Enquiry form (#enquiry) or message us on WhatsApp and our team will assist you.";
  }

  if (q.includes("admission") || q.includes("enquir") || q.includes("join") || q.includes("apply") || q.includes("register")) {
    return "To enquire about admissions, fill out the Admission Enquiry form on this page with the student's name, parent's name, mobile number, current class, and preferred course (MHT-CET, JEE, or NEET), or connect directly via WhatsApp.";
  }

  if (q.includes("test") || q.includes("mock") || q.includes("doubt") || q.includes("exam")) {
    return "We conduct regular topic-wise assessments and mock test series alongside dedicated doubt-solving sessions so students strengthen concepts continuously and build exam confidence.";
  }

  if (q.includes("faculty") || q.includes("teacher") || q.includes("mentor")) {
    return "Octopus Science Academy has 10+ expert faculty members with 10+ years of teaching experience, dedicated to concept-based learning and personal student attention across Physics, Chemistry, Mathematics, and Biology.";
  }

  if (q.includes("result") || q.includes("rank") || q.includes("topper") || q.includes("score") || q.includes("selection") || q.includes("about")) {
    return "Octopus Science Academy has mentored 5,000+ students with 10+ years of teaching experience, 1,000+ successful selections, and 10+ expert faculty across MHT-CET, JEE, and NEET preparation.";
  }

  if (q.includes("where") || q.includes("location") || q.includes("address") || q.includes("washim") || q.includes("contact") || q.includes("phone") || q.includes("whatsapp")) {
    return `Octopus Science Academy is located at ${siteConfig.contact.addressLine1} ${siteConfig.contact.addressLine2}. You can reach us at ${siteConfig.contact.phoneDisplay} or via the WhatsApp Enquiry button in the Contact section.`;
  }

  return "I can answer questions about our MHT-CET, JEE Main & Advanced, and NEET courses, mock tests, doubt-solving sessions, and how to submit an admission enquiry. For specific fee or batch details, please use the Admission Enquiry form or WhatsApp button.";
}

async function callGemini(messages: ChatMessage[], systemPrompt: string, apiKey: string): Promise<string | null> {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 350,
        },
      }),
    }
  );

  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === "string" && text.trim() ? text.trim() : null;
}

async function callOpenAI(messages: ChatMessage[], systemPrompt: string, apiKey: string): Promise<string | null> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.4,
      max_tokens: 350,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  return typeof text === "string" && text.trim() ? text.trim() : null;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Messages array is required." },
      { status: 400 }
    );
  }

  const sanitized: ChatMessage[] = rawMessages
    .slice(-10)
    .filter(
      (m): m is ChatMessage =>
        Boolean(m) &&
        typeof m === "object" &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string" &&
        (m as ChatMessage).content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 800),
    }));

  const latestUserMessage = [...sanitized].reverse().find((m) => m.role === "user");
  if (!latestUserMessage) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid question." },
      { status: 400 }
    );
  }

  const systemPrompt = buildSystemPrompt();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (geminiKey) {
    try {
      const reply = await callGemini(sanitized, systemPrompt, geminiKey);
      if (reply) {
        return NextResponse.json({ ok: true, reply, mode: "llm" });
      }
    } catch {
      // Fall through to grounded assistant if external call fails
    }
  }

  if (openaiKey) {
    try {
      const reply = await callOpenAI(sanitized, systemPrompt, openaiKey);
      if (reply) {
        return NextResponse.json({ ok: true, reply, mode: "llm" });
      }
    } catch {
      // Fall through to grounded assistant if external call fails
    }
  }

  const fallbackReply = answerFromKnowledgeBase(latestUserMessage.content);
  return NextResponse.json({
    ok: true,
    reply: fallbackReply,
    mode: "knowledge-base",
  });
}
