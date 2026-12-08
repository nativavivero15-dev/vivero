import type { Plant } from "./plant";

export type ChatSender = "assistant" | "user";

export interface QuickReply {
  id: string;
  label: string;
  /** Acción interna del árbol de decisiones (o texto libre si es "free"). */
  action: string;
  payload?: string;
}

export interface ChatActionLink {
  label: string;
  href: string;
  kind: "whatsapp" | "maps" | "blog";
  analyticsSource?: string;
}

export interface ChatMessageData {
  id: string;
  sender: ChatSender;
  text: string;
  timestamp: string;
  quickReplies?: QuickReply[];
  products?: Plant[];
  actionLinks?: ChatActionLink[];
}

export type AdvisorSpace = "interior" | "exterior" | "semisombra";
export type AdvisorLight = "poca" | "indirecta" | "sol_directo";
export type AdvisorExperience = "principiante" | "intermedia" | "coleccion";
export type AdvisorWatering = "poco" | "moderado" | "frecuente";

export interface AdvisorAnswers {
  space?: AdvisorSpace;
  light?: AdvisorLight;
  experience?: AdvisorExperience;
  watering?: AdvisorWatering;
}

export interface ConversationContext {
  lastTopic: string;
  advisorAnswers?: AdvisorAnswers;
  lastPlantName?: string;
}

export interface BotResponsePayload {
  text: string;
  quickReplies?: QuickReply[];
  products?: Plant[];
  actionLinks?: ChatActionLink[];
  nextAdvisorAnswers?: AdvisorAnswers | null;
  contextUpdate?: Partial<ConversationContext>;
}
