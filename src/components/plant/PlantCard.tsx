import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../lib/carrito";
import { formatPriceLabel } from "../../lib/formato";
import type { Plant } from "../../types/plant";
import { analytics } from "../../lib/analytics";
import { ArrowRightIcon, CartIcon } from "../ui/icons";
import ShippingBadge from "./ShippingBadge";

interface PlantCardProps {
  plant: Plant;
  rank?: number;
}

const roundButton =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/25 transition hover:bg-white hover:text-bosque focus-visible:outline-2 focus-visible:outline-white";

function PlantCard({ plant, rank }: PlantCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, ox: 50, oy: 50, on: false });
  const [mainImage, hoverImage] = plant.images;
  const detailUrl = `/producto/${plant.slug}`;
  const isBestSeller = rank !== undefined;
  const hasSizes = plant.sizes.length > 0;
  const { add } = useCart();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ rx: (y - 0.5) * -20, ry: (x - 0.5) * 20, ox: x * 100, oy: y * 100, on: true });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0, ox: 50, oy: 50, on: false });

  const tr = tilt.on ? "transform 0.08s linear" : "transform 0.65s cubic-bezier(.22,1,.36,1)";

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: "380px" }}
      className="aspect-[3/4] w-full"
    >
      {/* ── Contenedor 3D principal ── */}
      <div
        style={{
          position: "relative",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.on ? "8px" : "0"})`,
          transition: tr,
          willChange: "transform",
        }}
      >
        {/* Halo de luz verde detrás de la tarjeta */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "-24px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(78,160,100,0.45) 0%, transparent 70%)",
            transform: "translateZ(-18px)",
            filter: "blur(18px)",
            opacity: tilt.on ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Capa trasera oscura — da el grosor de la tarjeta */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "20px",
            background: "#071510",
            transform: "translateZ(-10px)",
            boxShadow: tilt.on
              ? "0 36px 72px -20px rgba(0,0,0,0.6), 0 12px 24px -10px rgba(0,0,0,0.35)"
              : "0 6px 20px -6px rgba(0,0,0,0.18)",
            transition: `box-shadow ${tilt.on ? "0.08s" : "0.65s"} ease`,
          }}
        />

        {/* ── Tarjeta principal: foto de fondo completo ── */}
        <article
          style={{
            position: "relative",
            height: "100%",
            borderRadius: "20px",
            overflow: "hidden",
            transformStyle: "preserve-3d",
            transform: "translateZ(0)",
          }}
        >
          {/* Foto de la planta — ocupa toda la tarjeta */}
          {mainImage ? (
            <>
              <Link
                to={detailUrl}
                tabIndex={-1}
                aria-hidden="true"
                className="absolute inset-0 block"
              >
                <img
                  src={mainImage}
                  alt=""
                  width={1200}
                  height={1200}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: tilt.on
                      ? `scale(1.08) translate(${tilt.ry * -0.3}px,${tilt.rx * 0.3}px)`
                      : "scale(1)",
                    transition: tr,
                  }}
                />
                {hoverImage && (
                  <img
                    src={hoverImage}
                    alt=""
                    width={1200}
                    height={1200}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 hover:opacity-100"
                  />
                )}
              </Link>

              {/* Gradiente oscuro en la parte inferior para legibilidad */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(5,15,10,0.92) 0%, rgba(5,15,10,0.45) 45%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
            </>
          ) : (
            /* Sin foto: fondo sólido con icono de marca */
            <div className="absolute inset-0 flex items-center justify-center bg-piedra">
              <img src="/marca/icono-192.png" alt="" width={192} height={192} className="w-1/4 opacity-20 grayscale" />
            </div>
          )}

          {/* Reflejo de luz blanca que sigue el cursor */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: tilt.on ? 1 : 0,
              transition: "opacity 0.25s ease",
              background: `radial-gradient(ellipse 75% 65% at ${tilt.ox}% ${tilt.oy}%, rgba(255,255,255,0.18) 0%, transparent 65%)`,
              mixBlendMode: "screen",
            }}
          />

          {/* Número del ranking (top de ventas) */}
          {isBestSeller && (
            <span className="font-display absolute left-3 top-3 flex h-9 min-w-9 items-center justify-center rounded-full bg-white/90 px-2.5 text-sm font-bold text-bosque shadow-sm sm:h-10 sm:min-w-10 sm:text-base">
              #{rank}
            </span>
          )}

          {/* ── Panel de vidrio flotante: nombre + precio + acción ── */}
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              right: "12px",
              transform: `translateZ(${tilt.on ? "22px" : "10px"})`,
              transition: tr,
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.18)",
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <Link
                to={detailUrl}
                className="block truncate text-sm font-semibold text-white hover:text-menta focus-visible:outline-2 focus-visible:outline-white sm:text-base"
              >
                {plant.name}
              </Link>
              <p className="mt-0.5 text-xs font-medium text-white/70 sm:text-sm">
                {formatPriceLabel(plant.prices)}
              </p>
              {plant.shipsNationwide && (
                <div className="mt-1 hidden sm:block">
                  <ShippingBadge light />
                </div>
              )}
            </div>

            {hasSizes ? (
              <Link
                to={detailUrl}
                aria-label={`Elegir tamaño de ${plant.name}`}
                className={roundButton}
              >
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => { add(plant); analytics.addToCart(plant.name, plant.prices[0]); }}
                aria-label={`Agregar ${plant.name} al carrito`}
                className={roundButton}
              >
                <CartIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default PlantCard;
