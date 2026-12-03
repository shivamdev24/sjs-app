import { NextResponse } from "next/server";
import { enquirySchema } from "../validation/enquiries";
import { saveEnquiry, type StoredEnquiry } from "./store";

export async function handleEnquiry(
  request: Request,
  source: StoredEnquiry["source"],
) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message:
          parsed.error.issues[0]?.message ?? "Please check your details.",
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  try {
    await saveEnquiry({
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      requestType: data.requestType,
      subject: data.subject,
      message: data.message,
      source,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error(`Failed to save ${source} enquiry:`, error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your request. Please try again.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true, message: "Enquiry received." });
}
