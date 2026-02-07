import acaiClasico from "../assets/products/acai_brasilero.jpg";
import acaiTropical from "../assets/products/acai-tropical.jpeg";
import acaiChocolateBanana from "../assets/products/acai-chocolate-banana.jpeg";
import acaiFrutosRojos from "../assets/products/acai-frutos-rojos.jpeg";
import acaiPeanutButter from "../assets/products/acai-peanut-butter.jpeg";
import acaiProteico from "../assets/products/acai-proteico.jpeg";
import acaiVegano from "../assets/products/acai-vegano.jpeg";
import acaiPremium from "../assets/products/acai-premium.jpeg";
import acaiKids from "../assets/products/acai-kids.jpeg";

// IMÁGENES POR ORDEN
const orderedImages = [
  acaiClasico,
  acaiTropical,
  acaiChocolateBanana,
  acaiFrutosRojos,
  acaiPeanutButter,
  acaiProteico,
  acaiVegano,
  acaiPremium,
  acaiKids,
];

export default function ProductCard({ p, onAdd }) {
  // index viene implícito si React renderiza en orden
  const imageFromOrder = orderedImages[p.__index];

  const imageSrc = p.imagen || p.img || imageFromOrder;

  return (
    <div className="card">
      <div className="card__img">
        {imageSrc ? (
          <img src={imageSrc} alt={p.nombre || p.name} />
        ) : (
          <div className="imgPlaceholder">AÇAI</div>
        )}
      </div>

      <div className="card__body">
        <h3>{p.nombre || p.name}</h3>
        <p className="muted">{p.descripcion || p.description || "—"}</p>

        <div className="card__footer">
          <span className="price">
            {(p.precio ?? p.price).toFixed?.(2) ?? (p.precio ?? p.price)}€
          </span>

          {onAdd && (
            <button
              className="btn btn--primary btn--sm"
              onClick={() => onAdd(p)}
            >
              Añadir
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
