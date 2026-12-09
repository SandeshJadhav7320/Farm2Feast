
import { useState, useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

import {
  Send,
  X,
  Sparkles,
  LoaderCircle,
  Bot,
  Mic,
  MicOff,
} from "lucide-react";

import { useAIChat } from "../hooks/useAIChat";
import ProductCard from "./ProductCard";
import "./ai-chat.css";

interface AIChatWindowProps {
  onClose: () => void;
}

export default function AIChatWindow({
  onClose,
}: AIChatWindowProps) {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
  } = useAIChat();

  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading, error]);

  // Stop microphone when component is closed
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  // Send chat message
  const handleSend = async () => {
    const message = input.trim();

    if (!message || isLoading) return;

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setInput("");
    setVoiceError("");

    try {
      await sendMessage(message);
    } catch (err) {
      console.error("Chat message failed:", err);
    }
  };

  // Voice input
  const handleVoiceInput = () => {
    setVoiceError("");

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice recognition is not supported. Please use Google Chrome."
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError("");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;

      setInput((previous: string) =>
        previous.trim()
          ? `${previous.trim()} ${transcript}`
          : transcript
      );
    };

    recognition.onerror = (event: any) => {
      console.error("Speech Recognition Error:", event.error);

      const errors: Record<string, string> = {
        "not-allowed":
          "Microphone permission denied. Please allow microphone access.",
        "service-not-allowed":
          "Microphone permission denied. Please allow microphone access.",
        "no-speech":
          "No speech detected. Please try speaking again.",
        "audio-capture":
          "No microphone detected. Check your microphone connection.",
        network:
          "Speech recognition network error. Check your internet connection.",
      };

      setVoiceError(
        errors[event.error] ||
          `Speech recognition error: ${event.error}`
      );

      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (err) {
      console.error("Unable to start speech recognition:", err);

      setIsListening(false);

      setVoiceError(
        "Unable to start voice recognition. Please try again."
      );
    }
  };

  // Enter to send, Shift + Enter for a new line
  const handleKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="ai-chat-window pointer-events-auto fixed bottom-24 right-6 z-[9999] flex h-[560px] min-h-0 w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-500/20 bg-[#030906] shadow-2xl shadow-black/50"
      style={{ pointerEvents: "auto" }}
    >
      {/* Header */}
      <div className="relative shrink-0 overflow-hidden border-b border-gray-500/20 bg-gradient-to-r from-[#252a2e] via-[#343a40] to-[#454b50] px-4 py-4 text-white">

        <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-gray-300/15 blur-xl" />

        <div className="relative flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/20 bg-white/15 p-2.5 shadow-inner">
              <Sparkles size={23} />
            </div>

            <div>
              <h3 className="font-bold tracking-wide">
                Farm2Feast Assistant
              </h3>

              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />

                <p className="text-xs text-gray-200">
                  Your AI shopping assistant
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="relative z-10 cursor-pointer rounded-full p-2 text-white transition hover:rotate-90 hover:bg-white/20"
          >
            <X size={20} />
          </button>

        </div>
      </div>

      {/* Chat Messages */}
      <div
        ref={messagesContainerRef}
        tabIndex={0}
        className="min-h-0 flex-1 space-y-4 overflow-x-hidden overflow-y-auto overscroll-contain bg-gradient-to-b from-[#101418] to-[#030906] p-3"
        style={{
          pointerEvents: "auto",
          touchAction: "pan-y",
          scrollbarWidth: "thin",
          scrollbarColor: "#6b7280 #101418",
        }}
      >

        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="animate-[fadeInUp_0.4s_ease-out_both] rounded-2xl border border-gray-500/20 bg-[#252a2e] p-4 shadow-lg shadow-black/20">

            <div className="mb-3 flex items-center gap-2 text-gray-200">
              <div className="rounded-xl border border-gray-400/20 bg-gray-400/10 p-2">
                <Sparkles size={19} />
              </div>

              <span className="font-bold">
                Welcome to Farm2Feast!
              </span>
            </div>

            <p className="text-sm leading-relaxed text-gray-300">
              Hello! I can help you discover delicious Makhana
              products, check availability, track your orders,
              and answer your shopping questions.
            </p>

            <div className="mt-4 rounded-xl border border-gray-400/15 bg-white/[0.04] p-3">
              <p className="text-xs font-semibold text-gray-200">
                What would you like to explore today?
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Try asking: "Show me available Makhana products."
              </p>
            </div>

          </div>
        )}

        {/* Messages */}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col ${
              message.role === "user"
                ? "items-end"
                : "items-start"
            }`}
          >

            <div className="flex max-w-[90%] items-start gap-2">

              {message.role === "assistant" && (
                <div className="mt-1 shrink-0 rounded-full border border-gray-400/20 bg-[#343a40] p-2 text-gray-200">
                  <Bot size={16} />
                </div>
              )}

              <div
                className={`whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "rounded-br-sm bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md shadow-emerald-950/30"
                    : "rounded-bl-sm border border-gray-500/20 bg-[#30363b] text-gray-100 shadow-sm"
                }`}
              >
                {message.content}
              </div>

            </div>

            {/* Product Cards */}
            {message.role === "assistant" &&
              message.products &&
              message.products.length > 0 && (
                <div className="mt-3 w-full pl-9">

                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles size={15} className="text-gray-300" />

                    <h4 className="text-xs font-bold text-gray-200">
                      Products for you
                    </h4>

                    <span className="rounded-full border border-gray-500/20 bg-gray-500/10 px-2 py-0.5 text-[10px] font-semibold text-gray-300">
                      {message.products.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {message.products.map((product, index) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={index}
                      />
                    ))}
                  </div>

                </div>
              )}

          </div>
        ))}

        {/* Loading */}
        {isLoading && (
          <div className="flex animate-pulse items-center gap-2 text-sm text-gray-400">

            <div className="rounded-full border border-gray-500/20 bg-[#343a40] p-2 text-gray-200">
              <Sparkles size={16} />
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-gray-500/20 bg-[#30363b] px-4 py-3 shadow-sm">
              <LoaderCircle
                size={17}
                className="animate-spin text-gray-300"
              />

              <span>Assistant is thinking...</span>
            </div>

          </div>
        )}

        {/* API Error */}
        {error && (
          <div className="animate-[fadeInUp_0.3s_ease-out_both] rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />

      </div>

      {/* Input Footer */}
      <div className="relative z-10 shrink-0 border-t border-gray-500/20 bg-[#101418] p-3">

        <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#252a2e] p-1.5 transition-all duration-200 focus-within:border-gray-400/50 focus-within:ring-2 focus-within:ring-gray-400/10">

          {/* Text Input */}
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            rows={1}
            disabled={isLoading}
            spellCheck={true}
            className="min-h-10 max-h-28 flex-1 resize-none cursor-text select-text overflow-y-auto bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-gray-500 disabled:opacity-50"
            style={{
              color: "#ffffff",
              caretColor: "#ffffff",
              WebkitTextFillColor: "#ffffff",
              backgroundColor: "transparent",
              pointerEvents: "auto",
              userSelect: "text",
            }}
          />

          {/* Microphone */}
          <button
            type="button"
            onClick={handleVoiceInput}
            disabled={isLoading}
            aria-label={
              isListening ? "Stop voice input" : "Start voice input"
            }
            title={
              isListening ? "Stop listening" : "Speak your message"
            }
            className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white shadow-sm transition duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${
              isListening
                ? "animate-pulse bg-red-600 hover:bg-red-700"
                : "bg-gray-600 hover:scale-105 hover:bg-gray-500"
            }`}
          >
            {isListening ? (
              <MicOff size={19} />
            ) : (
              <Mic size={19} />
            )}
          </button>

          {/* Send */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition duration-200 hover:scale-105 hover:bg-emerald-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={18} />
          </button>

        </div>

        {isListening && (
          <p className="mt-2 text-center text-xs font-medium text-emerald-400">
            🎙 Listening... Speak in English
          </p>
        )}

        {voiceError && (
          <p className="mt-2 text-center text-xs text-red-400">
            {voiceError}
          </p>
        )}

        <p className="mt-2 text-center text-[10px] text-gray-500">
          Powered by Farm2Feast AI
        </p>

      </div>
    </div>
  );
}
