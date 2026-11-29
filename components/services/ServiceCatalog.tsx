import ServiceCard, {
  type ServiceCardData,
} from "@/components/services/ServiceCard";

export type ServiceCategory = "pooja" | "katha" | "occasions";

type CategoryFilter = "all" | ServiceCategory;

type ServiceCatalogProps = {
  services: ServiceCardData[];
  category: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onViewDetails: (service: ServiceCardData) => void;
  onBookNow: (service: ServiceCardData) => void;
};

const CATEGORIES: {
  value: CategoryFilter;
  label: string;
}[] = [
  { value: "all", label: "All Services" },
  { value: "pooja", label: "Pooja" },
  { value: "katha", label: "Katha" },
  { value: "occasions", label: "Sanskar & Occasions" },
];

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  pooja: "Pooja",
  katha: "Katha",
  occasions: "Sanskar & Occasions",
};

export default function ServiceCatalog({
  services,
  category,
  onCategoryChange,
  favourites,
  onToggleFavourite,
  onViewDetails,
  onBookNow,
}: ServiceCatalogProps) {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl scroll-mt-8 px-5 py-12 sm:px-8 lg:px-12"
    >
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
            Find your ceremony
          </p>

          <h2 className="font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
            Pooja & Katha Services
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-500 sm:text-base">
            Explore each service to learn about its purpose, traditional
            significance, duration, and arrangements.
          </p>
        </div>

        <p className="text-sm text-stone-500">
          {services.length} services available
        </p>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onCategoryChange(item.value)}
            aria-pressed={category === item.value}
            className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all ${
              category === item.value
                ? "border-[#681515] bg-[#681515] text-white shadow-md shadow-red-950/10"
                : "border-stone-200 bg-white text-stone-600 hover:border-orange-300 hover:text-[#681515]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Service cards */}
      {services.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              categoryLabel={CATEGORY_LABELS[service.category]}
              isFavorite={favourites.includes(service.id)}
              onToggleFavorite={onToggleFavourite}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
          <h3 className="font-serif text-xl font-semibold text-[#641414]">
            No services found
          </h3>
          <p className="mt-2 text-sm text-stone-500">
            Try selecting another category.
          </p>
        </div>
      )}
    </section>
  );
}
