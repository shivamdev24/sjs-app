// "use client";

// import React, { useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   CalendarDays,
//   Check,
//   CheckCircle2,
//   Clock3,
//   CreditCard,
//   Heart,
//   Info,
//   MapPin,
//   Minus,
//   Plus,
//   ShieldCheck,
//   Sparkles,
//   Star,
//   Users,
//   Video,
//   X,
// } from "lucide-react";
// import ServiceCatalog, {
//   type ServiceCategory,
// } from "@/components/services/ServiceCatalog";

// import type { ServiceCardData } from "@/components/services/ServiceCard";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import Image from "next/image";

// type Category = "pooja" | "katha" | "occasions";

// type Service = {
//   id: string;
//   title: string;
//   category: Category;
//   price: number;
//   duration: string;
//   image: string;
//   description: string;
//   purpose: string;
//   significance: string;
//   includes: string[];
//   preparation: string[];
//   popular?: boolean;
// };

// const SERVICES: Service[] = [
//   {
//     id: "p1",
//     title: "Griha Pravesh Pooja",
//     category: "pooja",
//     price: 5100,
//     duration: "3–4 hours",
//     image:
//       "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A traditional Hindu housewarming ceremony performed when entering a new home.",
//     purpose:
//       "To mark a new beginning, offer prayers for the household, and seek blessings for peace and prosperity.",
//     significance:
//       "Griha Pravesh rituals traditionally include Ganesh worship, Kalash Sthapana, and other prayers according to the family's customs.",
//     includes: [
//       "Pandit for the agreed ceremony",
//       "Ganesh and Kalash worship",
//       "Guidance through the ritual",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Clean the home and prepare the pooja area.",
//       "Keep the entrance and pooja space accessible.",
//       "Discuss the preferred muhurat with the Pandit.",
//     ],
//     popular: true,
//   },
//   {
//     id: "p2",
//     title: "Satyanarayan Pooja",
//     category: "pooja",
//     price: 2100,
//     duration: "2–3 hours",
//     image:
//       "https://images.unsplash.com/photo-1604608672516-4d7f8a0e3e67?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A devotional worship of Lord Satyanarayan, commonly performed at home with family.",
//     purpose:
//       "Families often perform this pooja during new beginnings, family milestones, and occasions of thanksgiving.",
//     significance:
//       "The ceremony traditionally includes worship, the Satyanarayan Katha, prayers, and prasad distribution.",
//     includes: [
//       "Pandit-led worship",
//       "Katha recitation",
//       "Aarti and prasad guidance",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Arrange a clean space for the altar.",
//       "Keep a platform, flowers, and fruits ready if arranging your own samagri.",
//       "Invite family members to participate in the Katha.",
//     ],
//     popular: true,
//   },
//   {
//     id: "p3",
//     title: "Ganesh Pooja",
//     category: "pooja",
//     price: 1500,
//     duration: "1–2 hours",
//     image:
//       "https://images.unsplash.com/photo-1563286391-4e7cb8a9942a?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A traditional prayer to Lord Ganesha before important beginnings and auspicious occasions.",
//     purpose:
//       "Performed to seek blessings for wisdom, auspicious beginnings, and the successful completion of important undertakings.",
//     significance:
//       "Ganesh worship holds an important place in many Hindu ceremonies and family traditions.",
//     includes: [
//       "Ganesh worship and mantra recitation",
//       "Aarti guidance",
//       "Ritual instructions",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Prepare a clean worship space.",
//       "Arrange flowers, fruits, and offerings if required.",
//       "Share the occasion and family traditions in advance.",
//     ],
//   },
//   {
//     id: "p4",
//     title: "Lakshmi Pooja",
//     category: "pooja",
//     price: 2500,
//     duration: "2 hours",
//     image:
//       "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "Devotional worship of Goddess Lakshmi, particularly associated with abundance and well-being.",
//     purpose:
//       "Often performed during Diwali, new business beginnings, and other auspicious family occasions.",
//     significance:
//       "The ceremony typically involves prayers, offerings, and aarti according to the family's tradition.",
//     includes: [
//       "Lakshmi worship",
//       "Mantra and aarti guidance",
//       "Ritual preparation instructions",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Clean the worship area.",
//       "Arrange a clean altar and appropriate offerings.",
//       "Confirm whether the ceremony is for Diwali, a home, or a business.",
//     ],
//   },
//   {
//     id: "p5",
//     title: "Navgraha Pooja",
//     category: "pooja",
//     price: 4100,
//     duration: "3–4 hours",
//     image:
//       "https://images.unsplash.com/photo-1602410381014-41dffec76da8?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A traditional ritual involving prayers to the nine planetary deities in Hindu astrology.",
//     purpose:
//       "Families may arrange this pooja for important life transitions or as part of a prescribed religious observance.",
//     significance:
//       "The ritual and its sequence depend on the family's tradition and the Pandit's guidance.",
//     includes: [
//       "Pandit-led Navgraha worship",
//       "Mantra recitation",
//       "Ritual guidance",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Share the reason for the pooja when booking.",
//       "Ask the Pandit about the recommended muhurat.",
//       "Confirm the exact samagri list in advance.",
//     ],
//   },
//   {
//     id: "p6",
//     title: "Shiv Pooja",
//     category: "pooja",
//     price: 1800,
//     duration: "2 hours",
//     image:
//       "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "Devotional worship of Lord Shiva with traditional offerings and prayers.",
//     purpose:
//       "Often performed during Shravan, Mondays, Mahashivratri, and other occasions important to devotees.",
//     significance:
//       "Depending on the tradition, the ceremony may include abhishek, mantra recitation, and aarti.",
//     includes: [
//       "Shiva worship",
//       "Mantra and aarti guidance",
//       "Ritual instructions",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Prepare the altar or Shivling arrangement, if applicable.",
//       "Confirm the preferred ritual with the Pandit.",
//       "Discuss any specific family traditions.",
//     ],
//   },
//   {
//     id: "k1",
//     title: "Satyanarayan Katha",
//     category: "katha",
//     price: 2100,
//     duration: "2–3 hours",
//     image:
//       "https://images.unsplash.com/photo-1583353495817-2856cbf932c0?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A devotional narration of the Satyanarayan Vrat Katha with worship of Lord Vishnu.",
//     purpose:
//       "Commonly arranged for family milestones, housewarming ceremonies, and thanksgiving observances.",
//     significance:
//       "The ceremony usually includes the Katha narration, worship, aarti, and prasad distribution.",
//     includes: [
//       "Pandit-led Katha",
//       "Worship and aarti",
//       "Guidance for Vrat observance",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Arrange seating for family and guests.",
//       "Prepare the altar and prasad arrangements.",
//       "Confirm whether the Katha will be in Hindi or another language.",
//     ],
//     popular: true,
//   },
//   {
//     id: "k2",
//     title: "Ram Katha",
//     category: "katha",
//     price: 11000,
//     duration: "3–5 days",
//     image:
//       "https://images.unsplash.com/photo-1604928135898-755712e5eb98?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A devotional narration of the life and teachings of Lord Shri Ram.",
//     purpose:
//       "Organised by families and communities for spiritual reflection and collective devotion.",
//     significance:
//       "The programme may include selected Ramayana episodes, devotional singing, and concluding prayers.",
//     includes: [
//       "Katha programme planning",
//       "Narration by the agreed speaker",
//       "Schedule coordination",
//       "Venue and arrangements consultation",
//     ],
//     preparation: [
//       "Confirm the number of days and daily schedule.",
//       "Discuss the language and style of narration.",
//       "Coordinate seating, sound, and venue requirements.",
//     ],
//   },
//   {
//     id: "k3",
//     title: "Shrimad Bhagwat Katha",
//     category: "katha",
//     price: 21000,
//     duration: "7 days",
//     image:
//       "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A multi-day devotional discourse based on the Shrimad Bhagavatam.",
//     purpose:
//       "Families and communities organise Bhagwat Katha for devotional learning and collective worship.",
//     significance:
//       "The programme often includes scriptural narration, bhajans, and a concluding observance. Its scope varies by arrangement.",
//     includes: [
//       "Seven-day programme planning",
//       "Narration and discourse coordination",
//       "Daily schedule discussion",
//       "Venue requirements consultation",
//     ],
//     preparation: [
//       "Confirm the dates and venue.",
//       "Discuss the speaker, language, and programme format.",
//       "Plan seating, audio, and guest arrangements.",
//     ],
//     popular: true,
//   },
//   {
//     id: "k4",
//     title: "Shiv Katha",
//     category: "katha",
//     price: 15000,
//     duration: "5 days",
//     image:
//       "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A devotional programme exploring stories and teachings associated with Lord Shiva.",
//     purpose:
//       "Often organised during religious observances or family and community gatherings.",
//     significance:
//       "The narration and daily schedule are arranged according to the selected tradition.",
//     includes: [
//       "Programme planning",
//       "Narration coordination",
//       "Daily schedule discussion",
//       "Venue guidance",
//     ],
//     preparation: [
//       "Confirm the duration and dates.",
//       "Discuss the preferred language.",
//       "Plan seating and sound arrangements.",
//     ],
//   },
//   {
//     id: "o1",
//     title: "Marriage Ceremony",
//     category: "occasions",
//     price: 15000,
//     duration: "6–8 hours",
//     image:
//       "https://images.unsplash.com/photo-1583353495817-2856cbf932c0?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "Traditional Vedic wedding rituals conducted according to the family's customs.",
//     purpose:
//       "To solemnise a marriage through sacred vows, prayers, and customary ceremonies.",
//     significance:
//       "The ritual sequence varies by regional and family tradition and should be agreed with the Pandit.",
//     includes: [
//       "Wedding ritual consultation",
//       "Pandit coordination",
//       "Ceremony sequence discussion",
//       "Samagri planning",
//     ],
//     preparation: [
//       "Confirm the wedding date and venue.",
//       "Discuss regional customs and the ceremony sequence.",
//       "Confirm samagri and additional service requirements.",
//     ],
//   },
//   {
//     id: "o2",
//     title: "Engagement & Roka",
//     category: "occasions",
//     price: 5100,
//     duration: "2–3 hours",
//     image:
//       "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A traditional engagement or Roka ceremony marking an important family occasion.",
//     purpose:
//       "Families gather to exchange blessings and perform customary prayers for the couple.",
//     significance: "Rituals vary by community and family custom.",
//     includes: [
//       "Ceremony consultation",
//       "Pandit-led rituals",
//       "Aarti and prayer guidance",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Confirm the event schedule.",
//       "Share the family's customary rituals.",
//       "Arrange a suitable pooja space.",
//     ],
//   },
//   {
//     id: "o3",
//     title: "Mundan Sanskar",
//     category: "occasions",
//     price: 3100,
//     duration: "Around 2 hours",
//     image:
//       "https://images.unsplash.com/photo-1563286391-4e7cb8a9942a?auto=format&fit=crop&w=1000&q=85",
//     description:
//       "A traditional Hindu samskara associated with a child's first head-shaving ceremony.",
//     purpose:
//       "Performed by families as an important milestone in a child's life.",
//     significance:
//       "The timing and ritual sequence depend on family tradition and the child's circumstances.",
//     includes: [
//       "Pandit-led ceremony",
//       "Prayer and ritual guidance",
//       "Family tradition consultation",
//       "Samagri arrangement, if selected",
//     ],
//     preparation: [
//       "Discuss the child's age and preferred date with the family and Pandit.",
//       "Confirm venue arrangements.",
//       "Coordinate any additional arrangements separately.",
//     ],
//   },
// ];

// const CATEGORY_LABELS: Record<Category, string> = {
//   pooja: "Pooja",
//   katha: "Katha",
//   occasions: "Sanskar & Occasions",
// };

// const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

// const inputClass =
//   "h-12 rounded-xl border-stone-200 bg-white focus-visible:ring-orange-500";

// type BookingForm = {
//   date: string;
//   time: string;
//   participants: string;
//   locationType: "home" | "online";
//   address: string;
//   city: string;
//   pincode: string;
//   name: string;
//   phone: string;
//   email: string;
//   language: string;
//   samagriRequired: boolean;
//   specialRequests: string;
// };

// const INITIAL_FORM: BookingForm = {
//   date: "",
//   time: "",
//   participants: "1–5 people",
//   locationType: "home",
//   address: "",
//   city: "",
//   pincode: "",
//   name: "",
//   phone: "",
//   email: "",
//   language: "Hindi",
//   samagriRequired: true,
//   specialRequests: "",
// };

// export default function PoojaKathaPage() {
//   const [category, setCategory] = useState<"all" | ServiceCategory>("all");
//   const [view, setView] = useState<"catalog" | "detail" | "booking">("catalog");
//   const [selectedService, setSelectedService] = useState<Service | null>(null);
//   const [bookingStep, setBookingStep] = useState(1);
//   const [formData, setFormData] = useState<BookingForm>(INITIAL_FORM);
//   const [error, setError] = useState("");
//   const [favourites, setFavourites] = useState<string[]>([]);

//   const today = new Date();
//   const minDate = [
//     today.getFullYear(),
//     String(today.getMonth() + 1).padStart(2, "0"),
//     String(today.getDate()).padStart(2, "0"),
//   ].join("-");

//   const filteredServices = useMemo(
//     () =>
//       SERVICES.filter(
//         (service) => category === "all" || service.category === category,
//       ),
//     [category],
//   );

//   const updateForm = <K extends keyof BookingForm>(
//     field: K,
//     value: BookingForm[K],
//   ) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     setError("");
//   };

//   const openService = (service: Service) => {
//     setSelectedService(service);
//     setView("detail");
//     setBookingStep(1);
//     setError("");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const startBooking = () => {
//     setFormData(INITIAL_FORM);
//     setBookingStep(1);
//     setError("");
//     setView("booking");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const validateStep = () => {
//     if (bookingStep === 1) {
//       if (!formData.date || !formData.time) {
//         setError("Please select your preferred date and time.");
//         return false;
//       }

//       if (formData.date < minDate) {
//         setError("Please select today or a future date.");
//         return false;
//       }
//     }

//     if (bookingStep === 2 && formData.locationType === "home") {
//       if (
//         !formData.address.trim() ||
//         !formData.city.trim() ||
//         !/^\d{6}$/.test(formData.pincode)
//       ) {
//         setError("Enter your full address, city, and a valid 6-digit pincode.");
//         return false;
//       }
//     }

//     if (bookingStep === 3) {
//       if (!formData.name.trim()) {
//         setError("Please enter your full name.");
//         return false;
//       }

//       if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ""))) {
//         setError("Enter a valid 10-digit Indian mobile number.");
//         return false;
//       }

//       if (
//         formData.email &&
//         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
//       ) {
//         setError("Please enter a valid email address.");
//         return false;
//       }
//     }

//     setError("");
//     return true;
//   };

//   const nextStep = () => {
//     if (!validateStep()) return;
//     setBookingStep((step) => Math.min(step + 1, 4));
//   };

//   const previousStep = () => {
//     setError("");
//     if (bookingStep === 1) {
//       setView("detail");
//       return;
//     }
//     setBookingStep((step) => step - 1);
//   };

//   const submitBookingRequest = () => {
//     if (!selectedService) return;

//     // Connect your booking API here before displaying a successful
//     // submission state. This component does not process payments.
//     const bookingRequest = {
//       serviceId: selectedService.id,
//       service: selectedService.title,
//       price: selectedService.price,
//       ...formData,
//     };

//     console.info("Booking request ready for API submission", bookingRequest);
//     setBookingStep(4);
//     setError("");
//   };

//   const toggleFavourite = (id: string) => {
//     setFavourites((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
//     );
//   };

//   const Field = ({
//     label,
//     children,
//     hint,
//   }: {
//     label: string;
//     children: React.ReactNode;
//     hint?: string;
//   }) => (
//     <div className="space-y-2">
//       <Label className="text-sm font-semibold text-stone-800">{label}</Label>
//       {children}
//       {hint && <p className="text-xs leading-relaxed text-stone-500">{hint}</p>}
//     </div>
//   );

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#FCFAF6] pb-20 text-stone-800">
//       {/* HERO */}
//       {view === "catalog" && (
//         <>
//           <section className="relative isolate overflow-hidden border-b border-orange-100/70">
//             <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#fff9ed] via-[#FCFAF6] to-[#f7ead8]" />

//             <div
//               className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13]"
//               style={{
//                 backgroundImage:
//                   "radial-gradient(#a16207 0.8px, transparent 0.8px)",
//                 backgroundSize: "24px 24px",
//               }}
//             />

//             <div className="absolute -right-20 top-16 -z-10 h-72 w-72 rounded-full bg-orange-200/30 blur-[100px]" />
//             <div className="absolute -left-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-amber-200/30 blur-[90px]" />

//             <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
//               <div className="max-w-2xl">
//                 <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.17em] text-orange-800 shadow-sm">
//                   <Sparkles size={14} />
//                   Sacred Rituals & Ceremonies
//                 </div>

//                 <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#641414] sm:text-5xl lg:text-6xl">
//                   Bring sacred traditions
//                   <span className="mt-2 block italic text-[#B66B21]">
//                     into your home.
//                   </span>
//                 </h1>

//                 <p className="mt-6 max-w-xl text-base leading-8 text-stone-600 sm:text-lg">
//                   Discover traditional Poojas, devotional Kathas, and important
//                   Hindu ceremonies. Find the right ritual, learn what it
//                   involves, and plan your ceremony with experienced Pandits.
//                 </p>

//                 <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//                   <Button
//                     onClick={() =>
//                       document
//                         .getElementById("services")
//                         ?.scrollIntoView({ behavior: "smooth" })
//                     }
//                     className="h-13 rounded-xl bg-[#681515] px-7 text-white shadow-lg shadow-red-950/10 hover:bg-[#4f1010]"
//                   >
//                     Explore Services
//                     <ArrowRight className="ml-2 h-4 w-4" />
//                   </Button>

//                   <Button
//                     variant="outline"
//                     onClick={() => {
//                       setCategory("katha");
//                       document
//                         .getElementById("services")
//                         ?.scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="h-13 rounded-xl border-orange-200 bg-white/70 px-7 text-[#681515] hover:bg-orange-50"
//                   >
//                     Explore Katha
//                   </Button>
//                 </div>

//                 <div className="mt-9 grid grid-cols-3 gap-4 border-t border-orange-200/70 pt-6">
//                   <div>
//                     <p className="text-xl font-bold text-[#681515]">
//                       {SERVICES.length}+
//                     </p>
//                     <p className="mt-1 text-xs leading-5 text-stone-500">
//                       Ritual options
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xl font-bold text-[#681515]">Flexible</p>
//                     <p className="mt-1 text-xs leading-5 text-stone-500">
//                       Ceremony formats
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-xl font-bold text-[#681515]">Guided</p>
//                     <p className="mt-1 text-xs leading-5 text-stone-500">
//                       Booking process
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="relative mx-auto w-full max-w-lg">
//                 <div className="absolute -inset-4 rounded-[2rem] border border-orange-200/70" />
//                 <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-2xl shadow-orange-950/10">
//                   <img
//                     src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=90"
//                     alt="Traditional Hindu devotional ceremony"
//                     className="h-[340px] w-full rounded-[1.3rem] object-cover sm:h-[440px]"
//                   />

//                   <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/50 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:inset-x-7 sm:bottom-7">
//                     <div className="flex items-start gap-4">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-800">
//                         <Sparkles size={23} />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="font-serif text-lg font-semibold text-[#681515]">
//                           A meaningful ceremony starts here
//                         </p>
//                         <p className="mt-1 text-sm leading-6 text-stone-500">
//                           Explore rituals, understand the arrangements, and
//                           share your preferred date.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* SERVICE BENEFITS */}
//           <section className="mx-auto grid max-w-7xl gap-4 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
//             {[
//               {
//                 icon: ShieldCheck,
//                 title: "Ritual guidance",
//                 description: "Understand the ceremony before booking.",
//               },
//               {
//                 icon: CalendarDays,
//                 title: "Planned scheduling",
//                 description: "Share your preferred date and time.",
//               },
//               {
//                 icon: Users,
//                 title: "Family participation",
//                 description: "Plan for your guests and family customs.",
//               },
//               {
//                 icon: Heart,
//                 title: "Personalised requests",
//                 description: "Discuss language and ritual preferences.",
//               },
//             ].map((item) => (
//               <div
//                 key={item.title}
//                 className="flex gap-3 rounded-2xl border border-stone-200/80 bg-white p-5 transition-colors hover:border-orange-200"
//               >
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-800">
//                   <item.icon size={20} />
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-bold text-stone-900">
//                     {item.title}
//                   </h3>
//                   <p className="mt-1 text-xs leading-5 text-stone-500">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </section>

//           {/* CATALOG */}
//           {/* SERVICE CATALOG */}
//           <ServiceCatalog
//             services={filteredServices}
//             category={category}
//             onCategoryChange={setCategory}
//             favourites={favourites}
//             onToggleFavourite={toggleFavourite}
//             onViewDetails={(service) => openService(service)}
//             onBookNow={(service) => {
//               setSelectedService(service as Service);
//               startBooking();
//             }}
//           />
//         </>
//       )}

//       {/* SERVICE DETAILS */}
//       {view === "detail" && selectedService && (
//         <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
//           <button
//             onClick={() => setView("catalog")}
//             className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-stone-500 transition-colors hover:text-[#681515]"
//           >
//             <ArrowLeft size={17} />
//             Back to all services
//           </button>

//           <div className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm">
//             <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
//               <div className="relative min-h-[300px] lg:min-h-[570px]">
//                 <img
//                   src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=90"
//                   alt={selectedService.title}
//                   className="absolute inset-0 h-full w-full object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

//                 <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
//                   <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
//                     {CATEGORY_LABELS[selectedService.category]}
//                   </span>
//                   <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
//                     {selectedService.title}
//                   </h1>
//                   <p className="mt-3 max-w-md text-sm leading-6 text-white/85">
//                     {selectedService.description}
//                   </p>
//                   <div className="mt-6 flex flex-wrap gap-4 text-sm">
//                     <span className="inline-flex items-center gap-2">
//                       <Clock3 size={16} />
//                       {selectedService.duration}
//                     </span>
//                     <span className="inline-flex items-center gap-2">
//                       <Users size={16} />
//                       Family ceremony
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="p-6 sm:p-9 lg:p-10">
//                 <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
//                   About the ceremony
//                 </p>
//                 <h2 className="mt-2 font-serif text-2xl font-semibold text-[#641414]">
//                   Purpose & significance
//                 </h2>
//                 <p className="mt-4 text-sm leading-7 text-stone-600">
//                   {selectedService.purpose}
//                 </p>
//                 <p className="mt-3 text-sm leading-7 text-stone-600">
//                   {selectedService.significance}
//                 </p>

//                 <div className="mt-7 rounded-2xl border border-orange-100 bg-[#fffaf2] p-5">
//                   <div className="flex items-start justify-between gap-4">
//                     <div>
//                       <p className="text-xs font-semibold text-stone-500">
//                         Starting price
//                       </p>
//                       <p className="mt-1 text-3xl font-bold text-[#681515]">
//                         {formatPrice(selectedService.price)}
//                       </p>
//                       <p className="mt-2 text-xs leading-5 text-stone-500">
//                         Final charges depend on the ceremony scope, location,
//                         samagri, and any additional arrangements.
//                       </p>
//                     </div>
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-800">
//                       <Sparkles size={23} />
//                     </div>
//                   </div>
//                 </div>

//                 <Button
//                   onClick={startBooking}
//                   className="mt-6 h-12 w-full rounded-xl bg-[#681515] text-white hover:bg-[#4f1010]"
//                 >
//                   Request a Booking
//                   <ArrowRight className="ml-2 h-4 w-4" />
//                 </Button>

//                 <p className="mt-3 text-center text-xs text-stone-400">
//                   Your date and service will be confirmed separately.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-7 grid gap-6 md:grid-cols-2">
//             <Card className="rounded-2xl border-stone-200 bg-white shadow-sm">
//               <CardContent className="p-6 sm:p-7">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
//                     <CheckCircle2 size={22} />
//                   </div>
//                   <h2 className="font-serif text-xl font-semibold text-[#641414]">
//                     What&apos;s included
//                   </h2>
//                 </div>
//                 <ul className="mt-6 space-y-4">
//                   {selectedService.includes.map((item) => (
//                     <li
//                       key={item}
//                       className="flex items-start gap-3 text-sm leading-6 text-stone-600"
//                     >
//                       <Check
//                         size={17}
//                         className="mt-1 shrink-0 text-green-700"
//                       />
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>

//             <Card className="rounded-2xl border-stone-200 bg-white shadow-sm">
//               <CardContent className="p-6 sm:p-7">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-800">
//                     <CalendarDays size={22} />
//                   </div>
//                   <h2 className="font-serif text-xl font-semibold text-[#641414]">
//                     How to prepare
//                   </h2>
//                 </div>
//                 <ol className="mt-6 space-y-4">
//                   {selectedService.preparation.map((item, index) => (
//                     <li
//                       key={item}
//                       className="flex items-start gap-3 text-sm leading-6 text-stone-600"
//                     >
//                       <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-900">
//                         {index + 1}
//                       </span>
//                       {item}
//                     </li>
//                   ))}
//                 </ol>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="mt-6 flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-5">
//             <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" />
//             <p className="text-sm leading-6 text-stone-600">
//               Ritual sequences, mantras, auspicious timings, and required
//               materials may vary by region and family tradition. Confirm the
//               details with your Pandit before the ceremony.
//             </p>
//           </div>
//         </section>
//       )}

//       {/* BOOKING WIZARD */}
//       {view === "booking" && selectedService && (
//         <section className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
//           <button
//             onClick={previousStep}
//             className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-[#681515]"
//           >
//             <ArrowLeft size={17} />
//             {bookingStep === 1 ? "Back to service" : "Previous step"}
//           </button>

//           {bookingStep < 4 && (
//             <div className="mb-8">
//               <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
//                 Plan your ceremony
//               </p>
//               <h1 className="mt-2 font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
//                 Book your Pooja or Katha
//               </h1>
//               <p className="mt-3 text-sm leading-6 text-stone-500">
//                 Provide your preferences and review your request before
//                 submitting it.
//               </p>

//               <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
//                 {[
//                   { step: 1, label: "Schedule" },
//                   { step: 2, label: "Location" },
//                   { step: 3, label: "Your details" },
//                 ].map((item) => {
//                   const complete = bookingStep > item.step;
//                   const active = bookingStep === item.step;

//                   return (
//                     <div key={item.step}>
//                       <div
//                         className={`h-1.5 rounded-full transition-colors ${
//                           complete || active ? "bg-[#681515]" : "bg-stone-200"
//                         }`}
//                       />
//                       <div className="mt-3 flex items-center gap-2">
//                         <span
//                           className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//                             complete || active
//                               ? "bg-[#681515] text-white"
//                               : "bg-stone-100 text-stone-400"
//                           }`}
//                         >
//                           {complete ? <Check size={14} /> : item.step}
//                         </span>
//                         <span
//                           className={`text-xs font-semibold sm:text-sm ${
//                             active ? "text-[#681515]" : "text-stone-500"
//                           }`}
//                         >
//                           {item.label}
//                         </span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
//             <Card className="overflow-hidden rounded-2xl border-stone-200 bg-white shadow-sm">
//               {bookingStep < 4 && (
//                 <div className="border-b border-orange-100 bg-[#fffaf2] px-5 py-5 sm:px-8">
//                   <div className="flex items-center gap-4 p-2">
//                     <img
//                       src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=90"
//                       alt=""
//                       className="h-16 w-16 shrink-0 m-2 rounded-xl object-cover"
//                     />
//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-semibold text-stone-500">
//                         Selected service
//                       </p>
//                       <h2 className="mt-1 font-serif text-lg font-semibold text-[#641414]">
//                         {selectedService.title}
//                       </h2>
//                       <p className="mt-1 text-xs text-stone-500">
//                         {selectedService.duration}
//                       </p>
//                     </div>
//                     <p className="shrink-0 text-lg font-bold text-[#681515]">
//                       {formatPrice(selectedService.price)}
//                     </p>
//                   </div>
//                 </div>
//               )}

//               <CardContent className="p-5 sm:p-8">
//                 {bookingStep === 1 && (
//                   <div className="space-y-6">
//                     <div>
//                       <h2 className="font-serif text-2xl font-semibold text-[#641414]">
//                         Choose your schedule
//                       </h2>
//                       <p className="mt-2 text-sm leading-6 text-stone-500">
//                         Share your preferred date and time. Final availability
//                         and any recommended muhurat must be confirmed.
//                       </p>
//                     </div>

//                     <div className="grid gap-5 sm:grid-cols-2">
//                       <Field label="Preferred date">
//                         <Input
//                           type="date"
//                           min={minDate}
//                           value={formData.date}
//                           onChange={(e) => updateForm("date", e.target.value)}
//                           className={inputClass}
//                         />
//                       </Field>

//                       <Field label="Preferred time">
//                         <Input
//                           type="time"
//                           value={formData.time}
//                           onChange={(e) => updateForm("time", e.target.value)}
//                           className={inputClass}
//                         />
//                       </Field>

//                       <div className="sm:col-span-2">
//                         <Field
//                           label="Expected attendees"
//                           hint="Helps with seating and ceremony planning."
//                         >
//                           <select
//                             value={formData.participants}
//                             onChange={(e) =>
//                               updateForm("participants", e.target.value)
//                             }
//                             className={`${inputClass} w-full px-3 text-sm`}
//                           >
//                             <option>1–5 people</option>
//                             <option>6–15 people</option>
//                             <option>16–50 people</option>
//                             <option>More than 50 people</option>
//                           </select>
//                         </Field>
//                       </div>
//                     </div>

//                     <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
//                       <div className="flex items-start gap-3">
//                         <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-800" />
//                         <div>
//                           <p className="text-sm font-semibold text-[#681515]">
//                             Need an auspicious time?
//                           </p>
//                           <p className="mt-1 text-xs leading-6 text-stone-600">
//                             Mention your preferred occasion and any muhurat
//                             requirements in the special requests section.
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {bookingStep === 2 && (
//                   <div className="space-y-6">
//                     <div>
//                       <h2 className="font-serif text-2xl font-semibold text-[#641414]">
//                         Where will it take place?
//                       </h2>
//                       <p className="mt-2 text-sm leading-6 text-stone-500">
//                         Choose an in-person ceremony or an online arrangement,
//                         subject to service availability.
//                       </p>
//                     </div>

//                     <div className="grid gap-4 sm:grid-cols-2">
//                       {[
//                         {
//                           value: "home" as const,
//                           title: "Home or venue",
//                           description: "Pandit visits your selected location.",
//                           icon: MapPin,
//                         },
//                         {
//                           value: "online" as const,
//                           title: "Online ceremony",
//                           description: "Participate remotely by video call.",
//                           icon: Video,
//                         },
//                       ].map((option) => (
//                         <button
//                           key={option.value}
//                           type="button"
//                           onClick={() =>
//                             updateForm("locationType", option.value)
//                           }
//                           className={`rounded-2xl border p-5 text-left transition-all ${
//                             formData.locationType === option.value
//                               ? "border-orange-500 bg-orange-50 ring-1 ring-orange-200"
//                               : "border-stone-200 hover:border-orange-200"
//                           }`}
//                         >
//                           <div className="flex items-center justify-between">
//                             <option.icon className="h-6 w-6 text-[#681515]" />
//                             {formData.locationType === option.value && (
//                               <CheckCircle2 className="h-5 w-5 text-orange-700" />
//                             )}
//                           </div>
//                           <p className="mt-4 font-semibold text-stone-900">
//                             {option.title}
//                           </p>
//                           <p className="mt-2 text-xs leading-5 text-stone-500">
//                             {option.description}
//                           </p>
//                         </button>
//                       ))}
//                     </div>

//                     {formData.locationType === "home" ? (
//                       <div className="space-y-5">
//                         <Field label="Complete address">
//                           <Textarea
//                             placeholder="House / flat number, street, landmark"
//                             value={formData.address}
//                             onChange={(e) =>
//                               updateForm("address", e.target.value)
//                             }
//                             className="min-h-24 resize-y rounded-xl border-stone-200"
//                           />
//                         </Field>

//                         <div className="grid gap-5 sm:grid-cols-2">
//                           <Field label="City">
//                             <Input
//                               placeholder="Enter city"
//                               value={formData.city}
//                               onChange={(e) =>
//                                 updateForm("city", e.target.value)
//                               }
//                               className={inputClass}
//                             />
//                           </Field>

//                           <Field label="Pincode">
//                             <Input
//                               placeholder="6-digit pincode"
//                               inputMode="numeric"
//                               maxLength={6}
//                               value={formData.pincode}
//                               onChange={(e) =>
//                                 updateForm(
//                                   "pincode",
//                                   e.target.value.replace(/\D/g, "").slice(0, 6),
//                                 )
//                               }
//                               className={inputClass}
//                             />
//                           </Field>
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4 text-sm leading-6 text-stone-600">
//                         Online availability, video-call arrangements, and
//                         service suitability will be confirmed with you.
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 {bookingStep === 3 && (
//                   <div className="space-y-6">
//                     <div>
//                       <h2 className="font-serif text-2xl font-semibold text-[#641414]">
//                         Your details & requirements
//                       </h2>
//                       <p className="mt-2 text-sm leading-6 text-stone-500">
//                         Provide your contact information and let us know about
//                         your preferred language and arrangements.
//                       </p>
//                     </div>

//                     <div className="grid gap-5 sm:grid-cols-2">
//                       <Field label="Full name">
//                         <Input
//                           autoComplete="name"
//                           placeholder="Your full name"
//                           value={formData.name}
//                           onChange={(e) => updateForm("name", e.target.value)}
//                           className={inputClass}
//                         />
//                       </Field>

//                       <Field label="Mobile number">
//                         <Input
//                           type="tel"
//                           autoComplete="tel"
//                           inputMode="numeric"
//                           maxLength={10}
//                           placeholder="10-digit mobile number"
//                           value={formData.phone}
//                           onChange={(e) =>
//                             updateForm(
//                               "phone",
//                               e.target.value.replace(/\D/g, "").slice(0, 10),
//                             )
//                           }
//                           className={inputClass}
//                         />
//                       </Field>

//                       <Field label="Email (optional)">
//                         <Input
//                           type="email"
//                           autoComplete="email"
//                           placeholder="you@example.com"
//                           value={formData.email}
//                           onChange={(e) => updateForm("email", e.target.value)}
//                           className={inputClass}
//                         />
//                       </Field>

//                       <Field label="Preferred language">
//                         <select
//                           value={formData.language}
//                           onChange={(e) =>
//                             updateForm("language", e.target.value)
//                           }
//                           className={`${inputClass} w-full px-3 text-sm`}
//                         >
//                           <option>Hindi</option>
//                           <option>Sanskrit</option>
//                           <option>English</option>
//                           <option>Other — discuss with Pandit</option>
//                         </select>
//                       </Field>
//                     </div>

//                     <div className="rounded-2xl border border-orange-100 bg-[#fffaf2] p-5">
//                       <label className="flex cursor-pointer items-start gap-3">
//                         <input
//                           type="checkbox"
//                           checked={formData.samagriRequired}
//                           onChange={(e) =>
//                             updateForm("samagriRequired", e.target.checked)
//                           }
//                           className="mt-1 h-4 w-4 accent-[#681515]"
//                         />
//                         <span>
//                           <span className="block text-sm font-semibold text-stone-900">
//                             I need Pooja Samagri
//                           </span>
//                           <span className="mt-1 block text-xs leading-6 text-stone-500">
//                             Request the required ritual materials. Availability,
//                             inclusions, and any additional charges must be
//                             confirmed before payment.
//                           </span>
//                         </span>
//                       </label>
//                     </div>

//                     <Field
//                       label="Special requests or Gotra (optional)"
//                       hint="Share family traditions, the occasion, preferred ritual details, or other requirements."
//                     >
//                       <Textarea
//                         placeholder="Tell us more about your ceremony..."
//                         value={formData.specialRequests}
//                         onChange={(e) =>
//                           updateForm("specialRequests", e.target.value)
//                         }
//                         className="min-h-28 resize-y rounded-xl border-stone-200"
//                       />
//                     </Field>
//                   </div>
//                 )}

//                 {bookingStep === 4 && (
//                   <div className="space-y-6">
//                     <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700">
//                       <CheckCircle2 size={30} />
//                     </div>

//                     <div>
//                       <h2 className="font-serif text-2xl font-semibold text-[#641414]">
//                         Review your request
//                       </h2>
//                       <p className="mt-2 text-sm leading-6 text-stone-500">
//                         Check your details before submitting. Your booking is
//                         not confirmed until availability and pricing have been
//                         verified.
//                       </p>
//                     </div>

//                     <div className="space-y-0 rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6">
//                       {[
//                         {
//                           label: "Service",
//                           value: selectedService.title,
//                         },
//                         {
//                           label: "Date",
//                           value: formData.date,
//                         },
//                         {
//                           label: "Time",
//                           value: formData.time,
//                         },
//                         {
//                           label: "Attendees",
//                           value: formData.participants,
//                         },
//                         {
//                           label: "Format",
//                           value:
//                             formData.locationType === "online"
//                               ? "Online"
//                               : "Home / venue",
//                         },
//                         {
//                           label: "Location",
//                           value:
//                             formData.locationType === "online"
//                               ? "Video-call arrangement to be confirmed"
//                               : `${formData.address}, ${formData.city} – ${formData.pincode}`,
//                         },
//                         {
//                           label: "Name",
//                           value: formData.name,
//                         },
//                         {
//                           label: "Mobile",
//                           value: formData.phone,
//                         },
//                         {
//                           label: "Language",
//                           value: formData.language,
//                         },
//                         {
//                           label: "Samagri",
//                           value: formData.samagriRequired
//                             ? "Requested"
//                             : "Not requested",
//                         },
//                       ].map((item) => (
//                         <div
//                           key={item.label}
//                           className="flex flex-col gap-1 border-b border-stone-200 py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-6"
//                         >
//                           <span className="text-sm text-stone-500">
//                             {item.label}
//                           </span>
//                           <span className="break-words text-sm font-semibold text-stone-800 sm:max-w-[65%] sm:text-right">
//                             {item.value}
//                           </span>
//                         </div>
//                       ))}

//                       {formData.specialRequests && (
//                         <div className="border-t border-stone-200 py-3">
//                           <p className="text-sm text-stone-500">
//                             Special requests
//                           </p>
//                           <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-stone-800">
//                             {formData.specialRequests}
//                           </p>
//                         </div>
//                       )}

//                       <div className="mt-3 flex items-center justify-between gap-4 border-t border-stone-200 pt-5">
//                         <div>
//                           <p className="font-semibold text-stone-900">
//                             Estimated starting price
//                           </p>
//                           <p className="mt-1 text-xs leading-5 text-stone-500">
//                             Additional charges may apply.
//                           </p>
//                         </div>
//                         <p className="shrink-0 text-2xl font-bold text-[#681515]">
//                           {formatPrice(selectedService.price)}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4 text-xs leading-6 text-stone-600">
//                       Submitting this request does not charge your card or
//                       confirm payment. The final price, date availability, and
//                       any extra charges should be agreed before payment.
//                     </div>
//                   </div>
//                 )}

//                 {error && (
//                   <div
//                     role="alert"
//                     className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
//                   >
//                     {error}
//                   </div>
//                 )}

//                 {bookingStep < 4 && (
//                   <div className="mt-8 flex flex-col-reverse gap-3 border-t border-stone-100 pt-6 sm:flex-row sm:justify-between">
//                     <Button
//                       variant="outline"
//                       onClick={previousStep}
//                       className="h-12 rounded-xl border-stone-200 px-5"
//                     >
//                       <ArrowLeft className="mr-2 h-4 w-4" />
//                       Back
//                     </Button>

//                     <Button
//                       onClick={nextStep}
//                       className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010]"
//                     >
//                       {bookingStep === 3 ? "Review request" : "Continue"}
//                       <ArrowRight className="ml-2 h-4 w-4" />
//                     </Button>
//                   </div>
//                 )}

//                 {bookingStep === 4 && (
//                   <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
//                     <Button
//                       variant="outline"
//                       onClick={() => setBookingStep(3)}
//                       className="h-12 rounded-xl border-stone-200"
//                     >
//                       <ArrowLeft className="mr-2 h-4 w-4" />
//                       Edit details
//                     </Button>

//                     <Button
//                       onClick={submitBookingRequest}
//                       className="h-12 rounded-xl bg-[#681515] px-7 text-white hover:bg-[#4f1010]"
//                     >
//                       Submit booking request
//                       <ArrowRight className="ml-2 h-4 w-4" />
//                     </Button>
//                   </div>
//                 )}

//                 {bookingStep === 4 && (
//                   <div className="mt-4 text-center">
//                     <p className="text-xs leading-5 text-stone-400">
//                       Payment is not collected by this demo component.
//                     </p>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>

//             {/* BOOKING SUMMARY */}
//             {bookingStep < 4 && (
//               <aside className="space-y-4 lg:sticky lg:top-6">
//                 <Card className="rounded-2xl border-stone-200 bg-white shadow-sm">
//                   <CardContent className="p-5">
//                     <h3 className="font-serif text-lg font-semibold text-[#641414]">
//                       Booking summary
//                     </h3>

//                     <div className="mt-4 flex gap-3">
//                       <Image
//                         width={100}
//                         height={100}
//                         src="/images/hawan.jpg"
//                         alt=""
//                         className="h-16 w-16 rounded-xl object-cover"
//                       />
//                       <div className="min-w-0">
//                         <p className="text-sm font-semibold text-stone-900">
//                           {selectedService.title}
//                         </p>
//                         <p className="mt-1 text-xs text-stone-500">
//                           {selectedService.duration}
//                         </p>
//                         <p className="mt-2 font-bold text-[#681515]">
//                           {formatPrice(selectedService.price)}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="my-5 border-t border-stone-100" />

//                     <div className="space-y-3 text-sm">
//                       <div className="flex items-start gap-2 text-stone-500">
//                         <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" />
//                         <span>{formData.date || "Date not selected"}</span>
//                       </div>
//                       <div className="flex items-start gap-2 text-stone-500">
//                         <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
//                         <span>{formData.time || "Time not selected"}</span>
//                       </div>
//                       <div className="flex items-start gap-2 text-stone-500">
//                         {formData.locationType === "online" ? (
//                           <Video className="mt-0.5 h-4 w-4 shrink-0" />
//                         ) : (
//                           <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
//                         )}
//                         <span>
//                           {formData.locationType === "online"
//                             ? "Online ceremony"
//                             : "Home or venue"}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="mt-5 rounded-xl bg-[#fff7e9] p-3">
//                       <p className="text-xs leading-5 text-stone-600">
//                         This is a starting estimate, not a final invoice.
//                         Confirm the price and arrangements before paying.
//                       </p>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 <div className="rounded-2xl border border-green-100 bg-green-50/60 p-5">
//                   <ShieldCheck className="h-6 w-6 text-green-800" />
//                   <h3 className="mt-3 text-sm font-bold text-stone-900">
//                     Clear booking process
//                   </h3>
//                   <p className="mt-2 text-xs leading-6 text-stone-600">
//                     Review the ceremony, confirm availability, and agree on
//                     pricing before payment is collected.
//                   </p>
//                 </div>
//               </aside>
//             )}
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }

import Link from "next/link";
import { Suspense } from "react";
import { Sparkles } from "lucide-react";
import { listPoojaKathaServices } from "@/services/poojaKatha";
import PoojaKathaCard from "@/components/pooja-katha/PoojaKathaCard";

type SearchParams = Promise<{ category?: string }>;

const tabClass = (active: boolean) =>
  `rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
    active
      ? "border-[#741010] bg-[#741010] text-white"
      : "border-stone-200 bg-white text-stone-600 hover:border-orange-200 hover:text-[#741010]"
  }`;

export default function PoojaKathaPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FCFAF6] pb-20 text-stone-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-orange-100/70 bg-gradient-to-br from-[#fff9ed] via-[#FCFAF6] to-[#f7ead8]">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.17em] text-orange-800 shadow-sm">
            <Sparkles size={14} />
            Sacred Rituals & Ceremonies
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#641414] sm:text-5xl lg:text-6xl">
            Bring sacred traditions
            <span className="mt-2 block italic text-[#B66B21]">
              into your home.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-stone-600 sm:text-lg">
            Discover traditional Poojas, devotional Kathas, and important Hindu
            ceremonies, then book with experienced Pandits.
          </p>

          <a
            href="#services"
            className="mt-8 inline-flex h-12 items-center rounded-xl bg-[#681515] px-7 text-sm font-semibold text-white shadow-lg shadow-red-950/10 hover:bg-[#4f1010]"
          >
            Explore Services
          </a>
        </div>
      </section>

      {/* Paste your existing SERVICE BENEFITS section here unchanged. */}

      {/* SERVICES */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-[#641414] sm:text-4xl">
            Choose your ceremony
          </h2>
          <p className="mt-3 text-sm leading-6 text-stone-500">
            Select a service to see its details and request a booking.
          </p>
        </div>

        <Suspense fallback={<ServicesSkeleton />}>
          <ServiceGrid searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}

async function ServiceGrid({ searchParams }: { searchParams: SearchParams }) {
  const { category } = await searchParams;
  const allServices = await listPoojaKathaServices();

  const excludedSlugs = ["KUNDALI_EMAIL", "KUNDALI_PHYSICAL", "KUNDALI_BOTH"];

  // Exclude Kundali products using their slugs
  const services = allServices.filter(
    (service) => !excludedSlugs.includes(service.slug),
  );

  const categories = Array.from(
    new Map(
      services.map((s): [string, string] => [s.categoryId, s.categoryName]),
    ),
  ).map(([id, name]) => ({ id, name }));

  const selected = categories.some((c) => c.id === category) ? category : null;

  const visible = selected
    ? services.filter((s) => s.categoryId === selected)
    : services;

  return (
    <>
      <nav className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/pooja-katha#services" className={tabClass(!selected)}>
          All
        </Link>

        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/pooja-katha?category=${c.id}#services`}
            className={tabClass(selected === c.id)}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      {visible.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visible.map((service, index) => (
            <PoojaKathaCard key={service.id} service={service} index={index} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-stone-500">
          No services are available in this category yet.
        </p>
      )}
    </>
  );
}

function ServicesSkeleton() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-3xl bg-[#F8EEDF]" />
      ))}
    </div>
  );
}
