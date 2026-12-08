import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useCart } from "../../lib/carrito";
import ChatbotButton from "./ChatbotButton";

// Carga diferida: la lógica conversacional y las respuestas solo se descargan al abrir el chat.
const LazyChatbotWindow = lazy(() => import("./ChatbotWindow"));

// Asistente virtual "Nativa Assistant": botón flotante + ventana conversacional.
function Chatbot() {
  const { isOpen: isCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => {
    setHasOpened(true);
    setIsOpen((prev) => !prev);
  }, []);

  // Si el visitante abre el carrito lateral, cerramos el chat para no saturar la pantalla.
  useEffect(() => {
    if (isCartOpen && isOpen) {
      setIsOpen(false);
    }
  }, [isCartOpen, isOpen]);

  return (
    <>
      {hasOpened && (
        <Suspense fallback={null}>
          <LazyChatbotWindow isOpen={isOpen} onClose={close} />
        </Suspense>
      )}
      <ChatbotButton isOpen={isOpen} onClick={toggle} />
    </>
  );
}

export default Chatbot;
