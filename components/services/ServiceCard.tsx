import { ArrowRight, Clock3, CreditCard, Heart, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export type ServiceCardData = {
  id: string;
  title: string;
  category: "pooja" | "katha" | "occasions";
  price: number;
  duration: string;
  image: string;
  description: string;
  popular?: boolean;
};

type ServiceCardProps = {
  service: ServiceCardData;
  categoryLabel: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onViewDetails: (service: ServiceCardData) => void;
  onBookNow: (service: ServiceCardData) => void;
};

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

export default function ServiceCard({
  service,
  categoryLabel,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
  onBookNow,
}: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-950/5">
      <div className="relative p-2">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-56 w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-[#681515]">
          {categoryLabel}
        </span>

        {service.popular && (
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#681515] px-3 py-1.5 text-xs font-semibold text-white">
            <Star size={12} />
            Popular choice
          </span>
        )}

        <button
          type="button"
          aria-label={
            isFavorite
              ? `Remove ${service.title} from favourites`
              : `Add ${service.title} to favourites`
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(service.id)}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#681515] transition-colors hover:bg-orange-50"
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <CardContent className="p-5 sm:p-6">
        <h3 className="font-serif text-xl font-semibold text-[#641414]">
          {service.title}
        </h3>

        <p className="mt-2 min-h-[66px] text-sm leading-6 text-stone-500">
          {service.description}
        </p>

        <div className="my-5 grid grid-cols-2 gap-3 border-y border-stone-100 py-4">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-xs text-stone-400">
              <Clock3 size={14} />
              Duration
            </div>
            <p className="text-sm font-semibold text-stone-800">
              {service.duration}
            </p>
          </div>

          <div>
            <div className="mb-1 flex items-center gap-1.5 text-xs text-stone-400">
              <CreditCard size={14} />
              Starting price
            </div>
            <p className="text-lg font-bold text-[#681515]">
              {formatPrice(service.price)}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => onViewDetails(service)}
            className="h-11 flex-1 rounded-xl border-orange-200 text-[#681515] hover:bg-orange-50"
          >
            View Details
          </Button>

          <Button
            onClick={() => onBookNow(service)}
            className="h-11 flex-1 rounded-xl bg-[#681515] text-white hover:bg-[#4f1010]"
          >
            Book Now
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
