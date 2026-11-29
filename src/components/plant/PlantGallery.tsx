import { useEffect, useState } from "react";

interface PlantGalleryProps {
  images: string[];
  name: string;
}

// Ícono de expandir (cuatro flechas hacia afuera).
function ExpandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 2h5M2 2v5M16 2h-5M16 2v5M2 16h5M2 16v-5M16 16h-5M16 16v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Lightbox: foto a pantalla completa con contador, flechas y cierre.
function Lightbox({
  images,
  name,
  initial,
  onClose,
}: {
  images: string[];
  name: string;
  initial: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const total = images.length;
  const go = (i: number) => setIndex((i + total) % total);

  // Cerrar con Escape y navegar con flechas del teclado.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      {/* Contador arriba a la derecha */}
      <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
        {index + 1} / {total}
      </span>

      {/* Botón cerrar */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="text-xl leading-none">×</span>
      </button>

      {/* Imagen */}
      <img
        src={images[index]}
        alt={`${name}, foto ${index + 1} de ${total}`}
        width={1200}
        height={1200}
        className="max-h-[90svh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      {/* Flechas (solo si hay más de una foto) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(index - 1); }}
            aria-label="Foto anterior"
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(index + 1); }}
            aria-label="Foto siguiente"
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-white"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}

// Galería de fotos de la ficha: foto grande con flechas, miniaturas y botón de expandir.
function PlantGallery({ images, name }: PlantGalleryProps) {
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = images.length;

  const go = (index: number) => setSelected((index + total) % total);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-piedra">
        {total > 0 ? (
          <img
            src={images[selected]}
            alt={`${name}, foto ${selected + 1} de ${total}`}
            width={1200}
            height={1200}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          // Productos sin foto (macetas, sustratos, parantes): hoja de la marca.
          <img
            src="/marca/icono-192.png"
            alt=""
            width={192}
            height={192}
            className="absolute left-1/2 top-1/2 w-1/4 -translate-x-1/2 -translate-y-1/2 opacity-30 grayscale"
          />
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(selected - 1)}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-bosque shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={() => go(selected + 1)}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-bosque shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            >
              <span aria-hidden="true">›</span>
            </button>
            {/* Contador arriba a la derecha (como pidió el jefe) */}
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-bosque shadow-sm">
              {selected + 1} / {total}
            </span>
          </>
        )}

        {/* Botón expandir abajo a la derecha (solo si hay foto) */}
        {total > 0 && (
          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="Ver foto en grande"
            className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-bosque shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
          >
            <ExpandIcon />
          </button>
        )}
      </div>

      {total > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === selected ? "true" : undefined}
              className={`aspect-square overflow-hidden rounded-lg bg-piedra transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 ${
                index === selected
                  ? "ring-2 ring-bosque ring-offset-2"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={image}
                alt=""
                width={1200}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <Lightbox
          images={images}
          name={name}
          initial={selected}
          onClose={() => setLightbox(false)}
        />
      )}
    </div>
  );
}

export default PlantGallery;
