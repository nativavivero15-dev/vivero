import { Link } from "react-router-dom";
import { analytics } from "../../lib/analytics";
import type { ChatMessageData, QuickReply } from "../../types/chatbot";
import { ArrowRightIcon, LeafIcon, MapPinIcon, WhatsAppIcon } from "../ui/icons";
import ProductRecommendation from "./ProductRecommendation";
import QuickReplies from "./QuickReplies";

interface ChatMessageProps {
  message: ChatMessageData;
  isLatest: boolean;
  disabled?: boolean;
  onQuickReply: (reply: QuickReply) => void;
  onNavigateProduct: () => void;
}

// Burbuja individual de mensaje (asistente o visitante) con tarjetas y acciones contextuales.
function ChatMessage({
  message,
  isLatest,
  disabled,
  onQuickReply,
  onNavigateProduct,
}: ChatMessageProps) {
  const isUser = message.sender === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[84%] rounded-2xl rounded-br-sm bg-bosque px-3.5 py-2.5 text-sm leading-relaxed text-crema shadow-xs">
          <p className="whitespace-pre-line break-words">{message.text}</p>
          {message.timestamp && (
            <span className="mt-1 block text-right text-[10px] text-salvia/80">
              {message.timestamp}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-menta text-hoja ring-1 ring-green-900/10"
      >
        <LeafIcon className="h-4 w-4" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="max-w-[95%] rounded-2xl rounded-tl-sm border border-green-900/10 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-bosque shadow-[0_1px_2px_rgba(32,59,45,0.04)]">
          <p className="whitespace-pre-line break-words">{message.text}</p>

          {message.products && message.products.length > 0 && (
            <div className="mt-3 grid gap-2">
              {message.products.map((plant) => (
                <ProductRecommendation
                  key={plant.slug}
                  plant={plant}
                  onNavigate={onNavigateProduct}
                />
              ))}
            </div>
          )}

          {message.actionLinks && message.actionLinks.length > 0 && (
            <div className="mt-3 flex flex-col gap-1.5">
              {message.actionLinks.map((link) =>
                link.kind === "blog" ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={onNavigateProduct}
                    className="inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-hoja/25 bg-menta/75 px-3.5 py-1.5 text-xs font-semibold text-bosque transition hover:border-bosque hover:bg-bosque hover:text-crema focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
                  >
                    <LeafIcon className="h-3.5 w-3.5 shrink-0" />
                    <span className="text-center leading-snug">{link.label}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (link.kind === "whatsapp" && link.analyticsSource) {
                        analytics.whatsappClick(link.analyticsSource);
                      }
                    }}
                    className={
                      link.kind === "whatsapp"
                        ? "inline-flex min-h-9 items-center justify-center gap-2 rounded-full bg-hoja px-3.5 py-1.5 text-xs font-semibold text-crema transition hover:bg-bosque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
                        : "inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-bosque/20 bg-lino px-3.5 py-1.5 text-xs font-semibold text-bosque transition hover:border-bosque hover:bg-arena focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
                    }
                  >
                    {link.kind === "whatsapp" ? (
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    ) : (
                      <MapPinIcon className="h-4 w-4 shrink-0" />
                    )}
                    <span className="text-center leading-snug">{link.label}</span>
                  </a>
                ),
              )}
            </div>
          )}

          {message.timestamp && (
            <span className="mt-1.5 block text-[10px] text-gray-400">{message.timestamp}</span>
          )}
        </div>

        {isLatest && message.quickReplies && message.quickReplies.length > 0 && (
          <QuickReplies
            replies={message.quickReplies}
            disabled={disabled}
            onSelect={onQuickReply}
          />
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
