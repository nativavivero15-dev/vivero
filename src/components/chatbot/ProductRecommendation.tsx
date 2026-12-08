import { Link } from "react-router-dom";
import { analytics } from "../../lib/analytics";
import { formatPriceLabel, productWhatsAppUrl } from "../../lib/formato";
import type { Plant } from "../../types/plant";
import { ArrowRightIcon, WhatsAppIcon } from "../ui/icons";

interface ProductRecommendationProps {
  plant: Plant;
  onNavigate?: () => void;
}

// Tarjeta compacta de recomendación dentro del chat con foto, precio y accesos directos.
function ProductRecommendation({ plant, onNavigate }: ProductRecommendationProps) {
  const image = plant.images[0];
  const priceLabel = formatPriceLabel(plant.prices);

  return (
    <article className="flex items-center gap-3 rounded-2xl border border-green-900/10 bg-crema p-2.5 transition hover:border-hoja/40">
      <Link
        to={`/producto/${plant.slug}`}
        onClick={onNavigate}
        className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-arena"
        aria-label={`Ver foto de ${plant.name}`}
      >
        {image ? (
          <img
            src={image}
            alt={plant.name}
            width={128}
            height={128}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src="/marca/icono-192.png"
            alt=""
            width={64}
            height={64}
            className="h-8 w-8 opacity-30 grayscale"
          />
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-hoja">
          {plant.category}
        </p>
        <Link
          to={`/producto/${plant.slug}`}
          onClick={onNavigate}
          className="block truncate text-sm font-semibold text-bosque hover:text-hoja focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
        >
          {plant.name}
        </Link>
        <p className="text-xs font-medium text-gray-600">{priceLabel}</p>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Link
            to={`/producto/${plant.slug}`}
            onClick={onNavigate}
            className="inline-flex min-h-7 items-center gap-1 rounded-full bg-bosque px-2.5 py-1 text-[11px] font-semibold text-crema transition hover:bg-hoja focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
          >
            Ver producto
            <ArrowRightIcon className="h-3 w-3" />
          </Link>

          <a
            href={productWhatsAppUrl(plant.name)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick("chatbot_product")}
            aria-label={`Consultar ${plant.name} por WhatsApp`}
            className="inline-flex min-h-7 items-center gap-1 rounded-full border border-bosque/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-bosque transition hover:border-bosque hover:bg-menta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
          >
            <WhatsAppIcon className="h-3 w-3 text-hoja" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProductRecommendation;
