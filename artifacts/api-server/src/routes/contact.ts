import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, inquiriesTable } from "@workspace/db";
import {
  SubmitContactBody,
  SubmitContactResponse,
  ListInquiriesResponse,
} from "@workspace/api-zod";
import {
  sendWhatsAppMessage,
  sendWhatsAppToCustomer,
} from "../lib/whatsapp";

const router: IRouter = Router();

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

router.post("/contact", async (req, res): Promise<void> => {
  const ip =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ??
    req.socket.remoteAddress ??
    "unknown";

  if (!checkRateLimit(ip)) {
    res.status(429).json({ error: "Too many requests. Please try again later." });
    return;
  }

  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, phone, bikeModel, service, message } = parsed.data;

  const [inquiry] = await db
    .insert(inquiriesTable)
    .values({ name, phone, bikeModel, service, message: message ?? null })
    .returning();

  req.log.info({ id: inquiry.id, phone }, "New contact inquiry saved");

  const ownerMsg = `🔔 *New Inquiry — Al Azeem Motors*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🏍️ Bike: ${bikeModel}\n🔧 Service: ${service}${message ? `\n💬 Message: ${message}` : ""}`;

  const customerMsg = `✅ *Al Azeem Motors Workshop*\n\nThank you *${name}*! We received your inquiry for *${service}*. Our team will call you shortly at ${phone}.\n\n📍 1150, Platform Road, Dooravani Nagar, KR Puram, Bangalore – 560016\n📞 +91 7299113335`;

  sendWhatsAppMessage(ownerMsg).catch(() => {});
  sendWhatsAppToCustomer(phone, customerMsg).catch(() => {});

  res.json(
    SubmitContactResponse.parse({
      success: true,
      message: "Your inquiry has been submitted! We will contact you shortly.",
      id: inquiry.id,
    })
  );
});

router.get("/contact/inquiries", async (req, res): Promise<void> => {
  const inquiries = await db
    .select()
    .from(inquiriesTable)
    .orderBy(desc(inquiriesTable.createdAt));

  res.json(
    ListInquiriesResponse.parse(
      inquiries.map((i) => ({
        ...i,
        createdAt: i.createdAt.toISOString(),
      }))
    )
  );
});

export default router;
