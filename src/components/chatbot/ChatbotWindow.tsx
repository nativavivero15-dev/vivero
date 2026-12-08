import { useEffect, useRef, useState, type FormEvent } from "react";
import { vivero } from "../../config/vivero";
import { useChatbot } from "../../hooks/useChatbot";
import { analytics } from "../../lib/analytics";
import { CloseIcon, LeafIcon, RefreshIcon, SendIcon, WhatsAppIcon } from "../ui/icons";
import ChatMessage from "./ChatMessage";

interface ChatbotWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

// Ventana desplegable del chatbot (cargada de forma diferida al abrir el asistente).
function ChatbotWindow({ isOpen, onClose }: ChatbotWindowProps) {
  const {
    messages,
    isTyping,
    error,
    clearError,
    sendMessage,
    selectQuickReply,
    resetChat,
    contextWhatsAppUrl,
  } = useChatbot();

  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll automático al último mensaje o cuando aparece el indicador de escritura.
  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [isOpen, messages, isTyping]);

  // Cierre con Escape y enfoque suave en escritorio al abrir.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    if (window.matchMedia("(min-width: 640px)").matches) {
      inputRef.current?.focus();
    }

    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendMessage(draft)) {
      setDraft("");
    }
  };

  const handleNavigateProduct = () => {
    // En móviles cerramos el chat para dejar visible de inmediato la ficha del producto.
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <section
      id="nativa-assistant-dialog"
      role="dialog"
      aria-label="Nativa Assistant, asistente virtual de Vivero Nativa"
      className="chatbot-enter fixed inset-x-3 bottom-19 z-50 flex h-[min(78dvh,590px)] flex-col overflow-hidden rounded-3xl border border-green-900/15 bg-crema shadow-[0_24px_60px_-16px_rgba(32,59,45,0.42)] sm:inset-x-auto sm:bottom-22 sm:right-6 sm:h-[min(74dvh,600px)] sm:w-[400px]"
    >
      {/* Encabezado */}
      <header className="flex items-center justify-between gap-3 bg-bosque px-4 py-3.5 text-crema">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12 text-menta">
            <LeafIcon className="h-5 w-5" />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-bosque"
            />
          </span>

          <div className="min-w-0">
            <h2 className="font-display truncate text-lg font-medium leading-tight">
              Nativa Assistant
            </h2>
            <p className="flex items-center gap-1.5 text-xs text-salvia">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              En línea · Asesor de plantas
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={resetChat}
            title="Reiniciar conversación"
            aria-label="Reiniciar conversación"
            className="flex h-9 w-9 items-center justify-center rounded-full text-salvia transition hover:bg-white/12 hover:text-crema focus-visible:outline-2 focus-visible:outline-white"
          >
            <RefreshIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar chat"
            className="flex h-9 w-9 items-center justify-center rounded-full text-salvia transition hover:bg-white/12 hover:text-crema focus-visible:outline-2 focus-visible:outline-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Historial de mensajes */}
      <div
        className="flex-1 space-y-3.5 overflow-y-auto px-3.5 py-4"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            message={message}
            isLatest={index === messages.length - 1}
            disabled={isTyping}
            onQuickReply={selectQuickReply}
            onNavigateProduct={handleNavigateProduct}
          />
        ))}

        {isTyping && (
          <div className="flex items-start gap-2" aria-label="Nativa Assistant está escribiendo">
            <span
              aria-hidden="true"
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-menta text-hoja ring-1 ring-green-900/10"
            >
              <LeafIcon className="h-4 w-4" />
            </span>
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-green-900/10 bg-white px-4 py-3">
              <span className="chatbot-dot h-2 w-2 rounded-full bg-hoja/70" />
              <span className="chatbot-dot h-2 w-2 rounded-full bg-hoja/70 [animation-delay:140ms]" />
              <span className="chatbot-dot h-2 w-2 rounded-full bg-hoja/70 [animation-delay:280ms]" />
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Acceso rápido contextual a WhatsApp */}
      <div className="flex items-center justify-between gap-2 border-t border-green-900/10 bg-lino px-3.5 py-2">
        <span className="truncate text-[11px] font-medium text-bosque/80">
          ¿Prefieres atención directa?
        </span>
        <a
          href={contextWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => analytics.whatsappClick("chatbot_footer")}
          aria-label={`Continuar por WhatsApp al ${vivero.telefonoVisible}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-menta px-3 py-1 text-xs font-semibold text-bosque transition hover:bg-bosque hover:text-crema focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>

      {/* Campo de mensaje */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-green-900/10 bg-white px-3 py-2.5"
        noValidate
      >
        {error && (
          <p role="alert" className="mb-1.5 px-1 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex items-center gap-2">
          <label htmlFor="nativa-chat-input" className="sr-only">
            Escribe tu consulta para Nativa Assistant
          </label>
          <input
            ref={inputRef}
            id="nativa-chat-input"
            type="text"
            value={draft}
            maxLength={240}
            placeholder="Escribe una planta o consulta..."
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) clearError();
            }}
            className="min-h-10 flex-1 rounded-full border border-green-900/15 bg-crema px-4 text-sm text-bosque placeholder:text-gray-500 focus:border-hoja focus:outline-none focus:ring-2 focus:ring-hoja/25"
          />

          <button
            type="submit"
            disabled={isTyping || draft.trim().length === 0}
            aria-label="Enviar mensaje"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bosque text-crema transition hover:bg-hoja focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 disabled:cursor-not-allowed disabled:bg-bosque/35"
          >
            <SendIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
    </section>
  );
}

export default ChatbotWindow;
