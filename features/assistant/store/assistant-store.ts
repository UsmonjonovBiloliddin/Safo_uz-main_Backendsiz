"use client";

import { create } from "zustand";
import { initialAssistantMessages } from "../data/initial-messages";
import { AssistantMessage, AssistantState } from "../model/types";

function getCurrentTime() {
  return new Date().toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildDemoReply(userText: string): string {
  const text = userText.toLowerCase();

  if (text.includes("narx")) {
    return "Hozircha demo rejim ishlayapti. Keyin real API ulanganda mahsulotlar va narxlar shu yerda aniq ko‘rsatiladi.";
  }

  if (text.includes("yetkaz") || text.includes("dostavka")) {
    return "Safo buyurtmalari bo‘yicha yetkazib berish hudud, vaqt va buyurtma hajmiga qarab belgilanadi. Real backend ulanganda bu yerda aniq ma’lumot chiqadi.";
  }

  if (text.includes("buyurtma") || text.includes("savatcha")) {
    return "Buyurtma berish uchun mahsulotni savatchaga qo‘shib, checkout orqali rasmiylashtirasiz. Keyin buyurtma holatini ham shu AI chat orqali ko‘rish mumkin bo‘ladi.";
  }

  if (text.includes("qaysi suv") || text.includes("suv turi")) {
    return "Agar siz kundalik ichimlik suvi izlayotgan bo‘lsangiz, yengil va toza tarkibli variant tavsiya qilinadi. Oila yoki ofis uchun esa katta hajmli mahsulot qulay bo‘ladi.";
  }

  return "Tushundim. Hozircha bu demo AI chat. Real API ulanganda mahsulotlar, narxlar, buyurtmalar va yetkazib berish bo‘yicha aniq javoblar qaytariladi.";
}

export const useAssistantStore = create<AssistantState>((set, get) => ({
  messages: initialAssistantMessages,
  input: "",
  isTyping: false,

  setInput: (value) => set({ input: value }),

  sendMessage: (content) => {
    const text = (content ?? get().input).trim();
    if (!text) return;

    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: getCurrentTime(),
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      input: "",
      isTyping: true,
    }));

    setTimeout(() => {
      const assistantMessage: AssistantMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: buildDemoReply(text),
        createdAt: getCurrentTime(),
      };

      set((state) => ({
        messages: [...state.messages, assistantMessage],
        isTyping: false,
      }));
    }, 850);
  },

  fillPromptToInput: (content) => {
    set({ input: content });
  },

  clearChat: () =>
    set({
      messages: initialAssistantMessages,
      input: "",
      isTyping: false,
    }),
}));