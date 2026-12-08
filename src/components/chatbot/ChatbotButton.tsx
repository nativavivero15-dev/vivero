import { CloseIcon, LeafIcon } from "../ui/icons";

interface ChatbotButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

// Botón flotante en la esquina inferior derecha con ícono botánico e indicador de disponibilidad.
function ChatbotButton({ isOpen, onClick }: ChatbotButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="nativa-assistant-dialog"
      aria-label={isOpen ? "Cerrar Nativa Assistant" : "Abrir Nativa Assistant, asesor de plantas"}
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full bg-bosque text-crema shadow-[0_10px_28px_-6px_rgba(32,59,45,0.55)] ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:bg-hoja focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800 sm:bottom-6 sm:right-6 ${
        isOpen ? "h-12 w-12 justify-center" : "h-13 px-4 sm:h-14 sm:px-5"
      }`}
    >
      <span className="relative flex items-center justify-center">
        {isOpen ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <>
            <LeafIcon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-bosque"
            />
          </>
        )}
      </span>

      {!isOpen && (
        <span className="text-sm font-semibold tracking-tight">
          <span className="sm:hidden">Asesor</span>
          <span className="hidden sm:inline">Nativa Assistant</span>
        </span>
      )}
    </button>
  );
}

export default ChatbotButton;
