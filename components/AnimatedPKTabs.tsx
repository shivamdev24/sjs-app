// "use client";

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Clock, CheckCircle2 } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

// const TABS = [
//   { id: "pooja", label: "Pooja" },
//   { id: "katha", label: "Katha" },
//   { id: "occasions", label: "Occasions" },
// ] as const;

// type TabId = (typeof TABS)[number]["id"];

// export default function AnimatedServiceTabs({
//   SERVICES,
//   setSelectedService,
//   setView,
//   setBookingStep,
// }: {
//   SERVICES: any;
//   setSelectedService: (s: any) => void;
//   setView: (v: ServiceView) => void;
//   setBookingStep: (n: number) => void;
// }) {
//   const [active, setActive] = useState<TabId>("pooja");

//   return (
//     <div className="w-full">
//       {/* Tab bar */}
//       <div className="mb-12 flex justify-center">
//         <div className="relative flex w-full max-w-md items-center rounded-full border border-gray-100 bg-white p-2 shadow-sm">
//           {TABS.map((tab) => {
//             const isActive = active === tab.id;
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActive(tab.id)}
//                 className={`relative z-10 flex-1 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
//                   isActive
//                     ? "text-orange-700"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 {isActive && (
//                   <motion.span
//                     layoutId="active-service-tab"
//                     className="absolute inset-0 -z-10 rounded-full bg-orange-50"
//                     transition={{ type: "spring", stiffness: 500, damping: 35 }}
//                   />
//                 )}
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Tab content */}
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={active}
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -8 }}
//           transition={{ duration: 0.25, ease: "easeOut" }}
//           className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
//         >
//           {(SERVICES as any)[active].map((service: any, index: number) => (
//             <motion.div
//               key={service.id}
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{
//                 duration: 0.3,
//                 delay: index * 0.06,
//                 ease: "easeOut",
//               }}
//             >
//               <Card className="group flex flex-col overflow-hidden rounded-[42px] border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
//                 <div className="relative h-56 w-full overflow-hidden">
//                   <img
//                     src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop"
//                     alt={service.title}
//                     className="h-full w-full rounded-[24px] border object-cover transition-transform duration-700 group-hover:scale-105"
//                   />
//                 </div>

//                 <CardContent className="flex flex-grow flex-col p-6">
//                   <div className="mb-4 text-black">
//                     <h3 className="mb-1 font-serif text-xl">{service.title}</h3>
//                     <p className="text-sm font-medium text-orange-600">
//                       Starting From {service.price}
//                     </p>
//                   </div>
//                   <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
//                     <Clock size={16} />
//                     <span>Duration: {service.duration}</span>
//                   </div>

//                   <ul className="mb-6 flex-grow space-y-2">
//                     {[
//                       "Experienced Pandit",
//                       "Samagri Available",
//                       "Online / Offline",
//                     ].map((item) => (
//                       <li
//                         key={item}
//                         className="flex items-center text-sm text-gray-600"
//                       >
//                         <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
//                         {item}
//                       </li>
//                     ))}
//                   </ul>

//                   <div className="mt-auto grid grid-cols-2 gap-3">
//                     <Button
//                       variant="outline"
//                       className="border-orange-200 text-[#600d0d] hover:bg-orange-50"
//                       onClick={() => {
//                         setSelectedService(service);
//                         setView("detail");
//                       }}
//                     >
//                       View Details
//                     </Button>
//                     <Button
//                       className="bg-orange-600 text-white shadow-md hover:bg-orange-700"
//                       onClick={() => {
//                         setSelectedService(service);
//                         setView("booking");
//                         setBookingStep(1);
//                       }}
//                     >
//                       Book Now
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type ServiceView = "catalog" | "detail" | "booking";

const TABS = [
  {
    id: "pooja",
    label: "Pooja",
  },
  {
    id: "katha",
    label: "Katha",
  },
  {
    id: "occasions",
    label: "Occasions",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

type Service = {
  id: string | number;
  title: string;
  price: string;
  duration: string;
  image?: string;
  description?: string;
};

type Services = Record<TabId, Service[]>;

interface AnimatedServiceTabsProps {
  SERVICES: Services;
  setSelectedService: (service: Service) => void;
  setView: React.Dispatch<React.SetStateAction<ServiceView>>;
  setBookingStep: React.Dispatch<React.SetStateAction<number>>;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function AnimatedServiceTabs({
  SERVICES,
  setSelectedService,
  setView,
  setBookingStep,
}: AnimatedServiceTabsProps) {
  const [active, setActive] = useState<TabId>("pooja");

  const activeServices = SERVICES[active] ?? [];

  const handleViewDetails = (service: Service) => {
    setSelectedService(service);
    setView("detail");
  };

  const handleBooking = (service: Service) => {
    setSelectedService(service);
    setBookingStep(1);
    setView("booking");
  };

  return (
    <div className="w-full">
      {/* ------------------------------------------------------------------ */}
      {/* Tab Bar                                                            */}
      {/* ------------------------------------------------------------------ */}

      <div className="mb-12 flex justify-center">
        <div className="relative flex w-full max-w-md items-center rounded-full border border-gray-100 bg-white p-2 shadow-sm">
          {TABS.map((tab) => {
            const isActive = active === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                aria-selected={isActive}
                role="tab"
                className={`relative z-10 flex-1 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-orange-700"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-service-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-orange-50"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 35,
                    }}
                  />
                )}

                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Tab Content                                                        */}
      {/* ------------------------------------------------------------------ */}

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -8,
          }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {activeServices.length > 0 ? (
            activeServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
              >
                <Card className="group flex h-full flex-col overflow-hidden rounded-[42px] border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  {/* ------------------------------------------------------ */}
                  {/* Image                                                    */}
                  {/* ------------------------------------------------------ */}

                  <div className="relative h-56 w-full overflow-hidden">
                    <img
                      src={
                        service.image ??
                        "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full rounded-[24px] border object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* ------------------------------------------------------ */}
                  {/* Content                                                  */}
                  {/* ------------------------------------------------------ */}

                  <CardContent className="flex flex-grow flex-col p-6">
                    <div className="mb-4 text-black">
                      <h3 className="mb-1 font-serif text-xl">
                        {service.title}
                      </h3>

                      <p className="text-sm font-medium text-orange-600">
                        Starting From {service.price}
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={16} strokeWidth={1.8} aria-hidden="true" />

                      <span>Duration: {service.duration}</span>
                    </div>

                    {/* Features */}
                    <ul className="mb-6 flex-grow space-y-2">
                      <li className="flex items-center text-sm text-gray-600">
                        <CheckCircle2
                          className="mr-2 h-4 w-4 shrink-0 text-green-600"
                          aria-hidden="true"
                        />
                        Experienced Pandit
                      </li>

                      <li className="flex items-center text-sm text-gray-600">
                        <CheckCircle2
                          className="mr-2 h-4 w-4 shrink-0 text-green-600"
                          aria-hidden="true"
                        />
                        Samagri Available
                      </li>

                      <li className="flex items-center text-sm text-gray-600">
                        <CheckCircle2
                          className="mr-2 h-4 w-4 shrink-0 text-green-600"
                          aria-hidden="true"
                        />
                        Online / Offline
                      </li>
                    </ul>

                    {/* ---------------------------------------------------- */}
                    {/* Actions                                                */}
                    {/* ---------------------------------------------------- */}

                    <div className="mt-auto grid grid-cols-2 gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        className="border-orange-200 text-[#600d0d] hover:bg-orange-50"
                        onClick={() => handleViewDetails(service)}
                      >
                        View Details
                      </Button>

                      <Button
                        type="button"
                        className="bg-orange-600 text-white shadow-md hover:bg-orange-700"
                        onClick={() => handleBooking(service)}
                      >
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            /* -------------------------------------------------------------- */
            /* Empty State                                                     */
            /* -------------------------------------------------------------- */

            <div className="col-span-full flex min-h-[240px] items-center justify-center rounded-[32px] border border-dashed border-gray-200 bg-gray-50">
              <div className="text-center">
                <h3 className="font-serif text-xl text-gray-800">
                  No services available
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Services for this category will be available soon.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}