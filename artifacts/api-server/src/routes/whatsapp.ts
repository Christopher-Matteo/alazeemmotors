import { Router, type IRouter } from "express";
import { getQr, getConnectionStatus } from "../lib/whatsapp";

const router: IRouter = Router();

router.get("/whatsapp/qr", (req, res): void => {
  const { connected, connecting } = getConnectionStatus();

  if (connected) {
    res.send(`<!DOCTYPE html><html><body style="background:#0a0a0a;color:#22c55e;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;flex-direction:column;gap:16px;">
      <div style="font-size:48px;">✅</div>
      <h2 style="margin:0">WhatsApp Connected!</h2>
      <p style="margin:0;color:#aaa">Notifications are active and working.</p>
    </body></html>`);
    return;
  }

  const qr = getQr();

  if (!qr) {
    res.send(`<!DOCTYPE html><html><body style="background:#0a0a0a;color:#F59E0B;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;flex-direction:column;gap:16px;">
      <div style="font-size:48px;">${connecting ? "⏳" : "❌"}</div>
      <h2 style="margin:0">${connecting ? "Connecting..." : "Not connected"}</h2>
      <p style="margin:0;color:#aaa">${connecting ? "Generating QR code, please refresh in a few seconds." : "WhatsApp is not initialised."}</p>
      <script>setTimeout(()=>location.reload(),3000)</script>
    </body></html>`);
    return;
  }

  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Al Azeem Motors — Scan WhatsApp QR</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0a0a0a; color: #fff; font-family: sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; flex-direction: column; gap: 24px; padding: 24px; }
    h1 { color: #F59E0B; font-size: 1.5rem; text-align: center; }
    p { color: #aaa; text-align: center; max-width: 340px; line-height: 1.5; }
    img { border: 4px solid #F59E0B; border-radius: 12px; width: 260px; height: 260px; background: #fff; padding: 8px; }
    .steps { background: #1a1a1a; border-radius: 12px; padding: 20px; max-width: 340px; }
    .steps ol { padding-left: 20px; display: flex; flex-direction: column; gap: 8px; }
    .steps li { color: #ddd; }
    .badge { background: #F59E0B; color: #000; font-weight: bold; font-size: 0.75rem; padding: 4px 12px; border-radius: 99px; }
  </style>
</head>
<body>
  <span class="badge">Al Azeem Motors Workshop</span>
  <h1>Scan to Activate WhatsApp Notifications</h1>
  <img src="${qr}" alt="WhatsApp QR Code" />
  <p>Open WhatsApp on the owner's phone, tap Linked Devices → Link a Device, then scan this code.</p>
  <div class="steps">
    <ol>
      <li>Open WhatsApp on the owner's phone</li>
      <li>Tap the 3-dot menu → <strong>Linked Devices</strong></li>
      <li>Tap <strong>Link a Device</strong></li>
      <li>Scan the QR code above</li>
    </ol>
  </div>
  <p style="font-size:0.8rem;color:#666">This page refreshes every 30 seconds. QR codes expire after ~60 seconds.</p>
  <script>setTimeout(()=>location.reload(),30000)</script>
</body>
</html>`);
});

export default router;
