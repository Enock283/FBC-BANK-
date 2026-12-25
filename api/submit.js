export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      error: "Telegram is not configured"
    });
  }

  const reference = "FBC-" + Date.now();

  const message =
    "New FBC loan enquiry received.\n" +
    "Reference: " + reference;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    if (!response.ok) {
      throw new Error("Telegram failed");
    }

    return res.status(200).json({
      success: true,
      reference
    });

  } catch (error) {
    return res.status(500).json({
      error: "Notification failed"
    });
  }
}
