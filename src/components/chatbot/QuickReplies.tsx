import type { QuickReply } from "../../types/chatbot";

interface QuickRepliesProps {
  replies: QuickReply[];
  disabled?: boolean;
  onSelect: (reply: QuickReply) => void;
}

// Botones de respuestas rápidas del flujo conversacional.
function QuickReplies({ replies, disabled = false, onSelect }: QuickRepliesProps) {
  if (replies.length === 0) return null;

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Opciones rápidas">
      {replies.map((reply) => (
        <button
          key={reply.id}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(reply)}
          className="min-h-9 rounded-full border border-bosque/15 bg-white px-3.5 py-1.5 text-left text-[13px] font-medium leading-snug text-bosque shadow-[0_1px_2px_rgba(32,59,45,0.05)] transition hover:border-bosque hover:bg-bosque hover:text-crema focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {reply.label}
        </button>
      ))}
    </div>
  );
}

export default QuickReplies;
