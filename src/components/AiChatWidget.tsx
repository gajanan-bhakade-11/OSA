"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the Octopus Science Academy Assistant. Ask me about MHT-CET, JEE Main & Advanced, NEET courses, mock tests, or admission enquiries.",
};

const QUICK_PROMPTS = [
  "Which courses do you offer?",
  "Tell me about MHT-CET prep",
  "How do I apply for admission?",
  "Do you conduct mock tests?",
];

export function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [assistantMode, setAssistantMode] = useState<"knowledge-base" | "llm">("knowledge-base");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              data.error ||
              "I couldn't process that right now. Please try the Admission Enquiry form or WhatsApp.",
          },
        ]);
      } else {
        if (data.mode === "llm" || data.mode === "knowledge-base") {
          setAssistantMode(data.mode);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: data.reply,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `neterr-${Date.now()}`,
          role: "assistant",
          content:
            "Connection error reaching the assistant service. Please try again or reach us via WhatsApp.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  const scrollToEnquiry = () => {
    setIsOpen(false);
    const el = document.getElementById("enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3 max-w-[calc(100vw-2rem)]">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Octopus Science Academy AI Chat Assistant"
            className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75dvh] rounded-3xl bg-[#161719] border border-[#303136] shadow-[0_24px_70px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-3 bg-[#222222] border-b border-[#303136] px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-white truncate">
                    OSA Academic Assistant
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#A5A7AE]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF7043]" />
                    <span>{assistantMode === "llm" ? "AI Live" : "Guided Academy Chat"}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#292929] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#292929] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[260px] max-h-[420px]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? "bg-[#FF7043] text-white rounded-br-sm"
                          : "bg-[#222222] border border-[#303136] text-[#E6E7EB] rounded-bl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-[#222222] border border-[#303136] px-4 py-2.5 text-xs text-[#A5A7AE]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF7043]" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              {/* Quick Suggestions when conversation just started */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-2 space-y-2">
                  <p className="text-[11px] uppercase tracking-wider text-[#777B84] font-semibold">
                    Quick Questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="rounded-full bg-[#222222] hover:bg-[#292929] border border-[#303136] hover:border-[#FF7043]/60 px-3 py-1.5 text-xs text-[#A5A7AE] hover:text-white transition-colors text-left"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Direct Enquiry Shortcut */}
            <div className="px-4 py-2 bg-[#101114] border-t border-[#303136] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#777B84]">Need personalized counselling?</span>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF7043] hover:text-[#FF5722] transition-colors"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-[#222222] border-t border-[#303136] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about MHT-CET, JEE, NEET..."
                aria-label="Ask Octopus Science Academy Assistant"
                className="flex-1 rounded-xl bg-[#161719] border border-[#303136] px-3.5 py-2.5 text-sm text-white placeholder-[#777B84] focus:outline-none focus:border-[#FF7043]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7043] hover:bg-[#FF5722] disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI chat assistant" : "Open AI chat assistant"}
        aria-expanded={isOpen}
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#222222] hover:bg-[#292929] border border-[#303136] hover:border-[#FF7043] p-2 sm:pl-3.5 sm:pr-5 sm:py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-colors touch-manipulation"
      >
        <span className="flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#FF7043] group-hover:bg-[#FF5722] text-white transition-colors">
          {isOpen ? <X className="h-4 w-4" /> : <MessageSquareText className="h-4 w-4" />}
        </span>
        <span className="hidden sm:inline">{isOpen ? "Close Chat" : "Ask AI Assistant"}</span>
      </motion.button>
    </div>
  );
}
