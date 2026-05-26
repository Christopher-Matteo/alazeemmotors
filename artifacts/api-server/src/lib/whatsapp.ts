import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
  type WASocket,
} from "@whiskeysockets/baileys";
import path from "path";
import fs from "fs";
import qrcode from "qrcode";
import { logger } from "./logger";

const SESSION_DIR = path.join(process.cwd(), ".whatsapp-session");
const OWNER_JID = "917299113335@s.whatsapp.net";

let sock: WASocket | null = null;
let currentQr: string | null = null;
let isConnected = false;
let isConnecting = false;

export function getQr(): string | null {
  return currentQr;
}

export function getConnectionStatus(): { connected: boolean; connecting: boolean } {
  return { connected: isConnected, connecting: isConnecting };
}

export async function initWhatsApp(): Promise<void> {
  if (isConnecting) return;
  isConnecting = true;

  if (!fs.existsSync(SESSION_DIR)) {
    fs.mkdirSync(SESSION_DIR, { recursive: true });
  }

  const { state, saveCreds } = await useMultiFileAuthState(SESSION_DIR);
  const { version } = await fetchLatestBaileysVersion();

  const waLogger = logger.child({ module: "baileys" });

  sock = makeWASocket({
    version,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, waLogger as Parameters<typeof makeCacheableSignalKeyStore>[1]),
    },
    printQRInTerminal: false,
    logger: waLogger as Parameters<typeof makeWASocket>[0]["logger"],
    browser: ["Al Azeem Motors", "Chrome", "1.0.0"],
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      try {
        currentQr = await qrcode.toDataURL(qr);
        logger.info("WhatsApp QR code generated — visit /api/whatsapp/qr to scan");
      } catch (err) {
        logger.error({ err }, "Failed to generate QR data URL");
      }
    }

    if (connection === "open") {
      isConnected = true;
      isConnecting = false;
      currentQr = null;
      logger.info("WhatsApp connected successfully");
    }

    if (connection === "close") {
      isConnected = false;
      isConnecting = false;
      const statusCode = (lastDisconnect?.error as { output?: { statusCode?: number } })?.output?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
      logger.warn({ statusCode, shouldReconnect }, "WhatsApp connection closed");

      if (shouldReconnect) {
        setTimeout(() => {
          logger.info("Reconnecting WhatsApp...");
          void initWhatsApp();
        }, 5000);
      } else {
        logger.warn("WhatsApp logged out — clearing session");
        fs.rmSync(SESSION_DIR, { recursive: true, force: true });
      }
    }
  });
}

export async function sendWhatsAppMessage(message: string): Promise<boolean> {
  if (!sock || !isConnected) {
    logger.warn("WhatsApp not connected, cannot send message");
    return false;
  }

  try {
    await sock.sendMessage(OWNER_JID, { text: message });
    logger.info({ to: OWNER_JID }, "WhatsApp message sent to owner");
    return true;
  } catch (err) {
    logger.error({ err }, "Failed to send WhatsApp message");
    return false;
  }
}

export async function sendWhatsAppToCustomer(phone: string, message: string): Promise<boolean> {
  if (!sock || !isConnected) return false;

  const digits = phone.replace(/\D/g, "");
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const jid = `${normalized}@s.whatsapp.net`;

  try {
    await sock.sendMessage(jid, { text: message });
    logger.info({ to: jid }, "WhatsApp confirmation sent to customer");
    return true;
  } catch (err) {
    logger.error({ err }, "Failed to send WhatsApp message to customer");
    return false;
  }
}
