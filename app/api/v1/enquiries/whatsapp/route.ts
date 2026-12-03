import { handleEnquiry } from "@/lib/enquiries/handler";

export async function POST(request: Request) {
  return handleEnquiry(request, "whatsapp");
}
