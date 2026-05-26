import { logger } from "./logger";

const FAST2SMS_API_KEY = process.env.FAST2SMS_API_KEY;
const OWNER_PHONE = "7299113335";

export async function sendOwnerSms(data: {
  name: string;
  phone: string;
  bikeModel: string;
  service: string;
}): Promise<void> {
  if (!FAST2SMS_API_KEY) {
    logger.warn("FAST2SMS_API_KEY not set, skipping SMS notification");
    return;
  }

  const message = `New inquiry from Al Azeem Motors Website.\nName: ${data.name}\nPhone: ${data.phone}\nBike: ${data.bikeModel}\nService: ${data.service}`;

  try {
    const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: FAST2SMS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        route: "q",
        message,
        language: "english",
        flash: 0,
        numbers: OWNER_PHONE,
      }),
    });

    const result = await response.json() as { return: boolean; message: string[] };
    if (!result.return) {
      logger.warn({ result }, "SMS to owner may have failed");
    } else {
      logger.info({ phone: OWNER_PHONE }, "Owner SMS sent successfully");
    }
  } catch (err) {
    logger.error({ err }, "Failed to send owner SMS");
  }
}

export async function sendCustomerSms(phone: string): Promise<void> {
  if (!FAST2SMS_API_KEY) {
    return;
  }

  const message =
    "Thank you for contacting Al Azeem Motors Workshop. Our team will contact you shortly. - Al Azeem Motors, Bangalore (+91 7299113335)";

  try {
    const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: FAST2SMS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        route: "q",
        message,
        language: "english",
        flash: 0,
        numbers: phone.replace(/\D/g, "").slice(-10),
      }),
    });

    const result = await response.json() as { return: boolean };
    if (result.return) {
      logger.info({ phone }, "Customer confirmation SMS sent");
    }
  } catch (err) {
    logger.error({ err }, "Failed to send customer SMS");
  }
}
