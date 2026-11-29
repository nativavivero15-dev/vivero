import { useEffect, useRef, useState } from "react";

interface PlantGalleryProps {
  images: string[];
  name: string;
}

function ExpandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 2h5M2 2v5M16 2h-5M16 2v5M2 16h5M2 16v-5M16 16h-5M16 16v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type AnimPhase = "idle" | "exit" | "enter";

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
  const [anim, setAnim] = useState<{ phase: AnimPhase; dir: 1 | -1 }>({ phase: "enter", dir: 1 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, ox: 50, oy: 50, on: false });
  const cardRef = useRef<HTMLDivElement>(null);
  const total = images.length;

  useEffect(() => {
    const t = setTimeout(() => setAnim({ phase: "idle", dir: 1 }), 10);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function navigate(dir: 1 | -1) {
    if (anim.phase !== "idle") return;
    setTilt({ rx: 0, ry: 0, ox: 50, oy: 50, on: false });
    setAnim({ phase: "exit", dir });
    setTimeout(() => {
      setIndex((i) => (i + dir + total) % total);
      setAnim({ phase: "enter", dir });
      setTimeout(() => setAnim({ phase: "idle", dir }), 350);
    }, 240);
  }

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (anim.phase !== "idle" || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ rx: (y - 0.5) * -12, ry: (x - 0.5) * 12, ox: x * 100, oy: y * 100, on: true });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0, ox: 50, oy: 50, on: false });

  // Transición de entrada/salida: giro 3D de la tarjeta entera
  const cardTransform = (() => {
    if (anim.phase === "exit") return `rotateY(${anim.dir * -90}deg) scale(0.85)`;
    if (anim.phase === "enter") return `rotateY(${anim.dir * 90}deg) scale(0.85)`;
    return `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.on ? "12px" : "0px"})`;
  })();

  const cardOpacity = anim.phase === "idle" ? 1 : 0;
  const cardTransition =
    anim.phase === "idle" && tilt.on
      ? "transform 0.09s linear"
      : "transform 0.3s cubic-bezier(.4,0,.2,1), opacity 0.24s ease";

  const isEntering = anim.phase === "enter" && index === initial;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ opacity: isEntering ? 0 : 1, transition: "opacity 0.35s ease" }}
      onClick={onClose}
    >
      {/* ── Fondo: imagen actual muy desenfocada + oscurecida = profundidad de ambiente ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ overflow: "hidden" }}
      >
        <img
          src={images[index]}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            filter: "blur(40px) brightness(0.28) saturate(1.8)",
            transform: "scale(1.15)",
          }}
        />
        {/* Viñeta para oscurecer los bordes */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, rgba(0,0,0,0.7) 100%)",
          }}
        />
      </div>

      {/* ── Halo de luz verde de marca detrás de la tarjeta ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-10"
        style={{
          width: "min(560px, 90vw)",
          height: "min(560px, 90vw)",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(60,140,80,0.35) 0%, transparent 70%)",
          filter: "blur(32px)",
          opacity: anim.phase === "idle" ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* ── UI: dots + contador + cerrar ── */}
      {total > 1 && (
        <div className="absolute top-5 left-1/2 z-30 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/30 px-4 py-1.5 backdrop-blur-md">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => { e.stopPropagation(); if (i !== index) navigate(i > index ? 1 : -1); }}
              aria-label={`Foto ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === index ? "h-2 w-7 bg-white" : "h-2 w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}

      <span className="absolute right-5 top-5 z-30 rounded-full bg-black/30 px-3 py-1 text-sm font-semibold text-white/80 backdrop-blur-md">
        {index + 1} / {total}
      </span>

      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute left-5 top-5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition duration-300 hover:bg-white/20 hover:rotate-90 focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="text-xl leading-none">×</span>
      </button>

      {/* ── Tarjeta 3D flotante ── */}
      <div
        style={{ perspective: "900px", zIndex: 20, position: "relative" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Contenedor preserve-3d que rota */}
        <div
          ref={cardRef}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{
            transformStyle: "preserve-3d",
            transform: cardTransform,
            opacity: cardOpacity,
            transition: cardTransition,
            willChange: "transform",
            cursor: "default",
          }}
        >
          {/* Capa de grosor trasera — visible en los bordes al inclinar */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "20px",
              background: "linear-gradient(135deg, #0d2918, #071510)",
              transform: "translateZ(-14px)",
              boxShadow: tilt.on
                ? "0 50px 100px -30px rgba(0,0,0,0.9), 0 20px 40px -20px rgba(0,0,0,0.6)"
                : "0 30px 60px -20px rgba(0,0,0,0.7)",
              transition: `box-shadow ${tilt.on ? "0.09s" : "0.6s"} ease`,
            }}
          />

          {/* Cara principal: foto */}
          <div
            style={{
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              transform: "translateZ(0)",
            }}
          >
            <img
              src={images[index]}
              alt={`${name}, foto ${index + 1} de ${total}`}
              width={1200}
              height={1200}
              style={{
                display: "block",
                maxHeight: "80svh",
                maxWidth: "min(680px, calc(100vw - 80px))",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                transform: tilt.on
                  ? `scale(1.04) translate(${tilt.ry * -0.25}px, ${tilt.rx * 0.25}px)`
                  : "scale(1)",
                transition: tilt.on ? "transform 0.09s linear" : "transform 0.6s cubic-bezier(.22,1,.36,1)",
              }}
            />

            {/* Reflejo de luz blanca que sigue el cursor */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                opacity: tilt.on ? 1 : 0,
                transition: "opacity 0.3s ease",
                background: `radial-gradient(ellipse 70% 60% at ${tilt.ox}% ${tilt.oy}%, rgba(255,255,255,0.14) 0%, transparent 60%)`,
                mixBlendMode: "screen",
              }}
            />

            {/* Borde especular — simula reflexión en el canto de la tarjeta */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "20px",
                pointerEvents: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Flechas laterales ── */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            aria-label="Foto anterior"
            className="absolute left-5 top-1/2 z-30 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-2xl text-white backdrop-blur-md transition duration-200 hover:bg-white/20 hover:scale-110 focus-visible:outline-2 focus-visible:outline-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            aria-label="Foto siguiente"
            className="absolute right-5 top-1/2 z-30 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-2xl text-white backdrop-blur-md transition duration-200 hover:bg-white/20 hover:scale-110 focus-visible:outline-2 focus-visible:outline-white"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}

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
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-bosque shadow-sm">
              {selected + 1} / {total}
            </span>
          </>
        )}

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
