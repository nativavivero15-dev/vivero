import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildContextualWhatsAppUrl,
  handleBotAction,
  handleUserText,
  MAIN_MENU_REPLIES,
  WELCOME_TEXT,
} from "../data/chatbotResponses";
import type {
  AdvisorAnswers,
  BotResponsePayload,
  ChatMessageData,
  ConversationContext,
  QuickReply,
} from "../types/chatbot";

const MAX_INPUT_LENGTH = 240;
const TYPING_DELAY_MS = 380;

function formatNow(): string {
  try {
    return new Intl.DateTimeFormat("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  } catch {
    return "";
  }
}

function createWelcomeMessage(): ChatMessageData {
  return {
    id: "welcome-0",
    sender: "assistant",
    text: WELCOME_TEXT,
    timestamp: "",
    quickReplies: MAIN_MENU_REPLIES,
  };
}

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessageData[]>(() => [createWelcomeMessage()]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [advisorAnswers, setAdvisorAnswers] = useState<AdvisorAnswers>({});
  const [context, setContext] = useState<ConversationContext>({ lastTopic: "inicio" });

  const idCounter = useRef(1);
  const timerRef = useRef<number | null>(null);

  const nextId = (prefix: string) => {
    idCounter.current += 1;
    return `${prefix}-${idCounter.current}`;
  };

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const scheduleAssistantReply = useCallback(
    (computeReply: () => BotResponsePayload) => {
      clearPendingTimer();
      setIsTyping(true);
      setError(null);

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        try {
          const reply = computeReply();

          if (reply.nextAdvisorAnswers === null) {
            setAdvisorAnswers({});
          } else if (reply.nextAdvisorAnswers !== undefined) {
            setAdvisorAnswers(reply.nextAdvisorAnswers);
          }

          if (reply.contextUpdate) {
            setContext((prev) => ({ ...prev, ...reply.contextUpdate }));
          }

          setMessages((prev) => [
            ...prev,
            {
              id: nextId("bot"),
              sender: "assistant",
              text: reply.text,
              timestamp: formatNow(),
              quickReplies: reply.quickReplies,
              products: reply.products,
              actionLinks: reply.actionLinks,
            },
          ]);
        } catch {
          setError("Ocurrió un inconveniente al responder. Intenta de nuevo o escríbenos por WhatsApp.");
        } finally {
          setIsTyping(false);
        }
      }, TYPING_DELAY_MS);
    },
    [clearPendingTimer],
  );

  const sendMessage = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed) {
        setError("Escribe tu consulta antes de enviar.");
        return false;
      }
      if (trimmed.length > MAX_INPUT_LENGTH) {
        setError(`Tu mensaje puede tener hasta ${MAX_INPUT_LENGTH} caracteres.`);
        return false;
      }
      if (isTyping) return false;

      setError(null);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("user"),
          sender: "user",
          text: trimmed,
          timestamp: formatNow(),
        },
      ]);

      const snapshotAdvisor = advisorAnswers;
      const snapshotContext = context;
      scheduleAssistantReply(() => handleUserText(trimmed, snapshotAdvisor, snapshotContext));
      return true;
    },
    [advisorAnswers, context, isTyping, scheduleAssistantReply],
  );

  const selectQuickReply = useCallback(
    (reply: QuickReply) => {
      if (isTyping) return;

      setError(null);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("user"),
          sender: "user",
          text: reply.label,
          timestamp: formatNow(),
        },
      ]);

      const snapshotAdvisor = advisorAnswers;
      const snapshotContext = context;
      scheduleAssistantReply(() =>
        handleBotAction(reply.action, reply.payload, snapshotAdvisor, snapshotContext),
      );
    },
    [advisorAnswers, context, isTyping, scheduleAssistantReply],
  );

  const resetChat = useCallback(() => {
    clearPendingTimer();
    setIsTyping(false);
    setError(null);
    setAdvisorAnswers({});
    setContext({ lastTopic: "inicio" });
    setMessages([{ ...createWelcomeMessage(), id: nextId("welcome"), timestamp: formatNow() }]);
  }, [clearPendingTimer]);

  const contextWhatsAppUrl = useMemo(() => buildContextualWhatsAppUrl(context), [context]);

  return {
    messages,
    isTyping,
    error,
    clearError: useCallback(() => setError(null), []),
    sendMessage,
    selectQuickReply,
    resetChat,
    contextWhatsAppUrl,
  };
}
