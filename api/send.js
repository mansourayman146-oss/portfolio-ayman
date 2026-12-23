import { Resend } from "resend";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return response.status(500).json({
      error: "Email service is not configured."
    });
  }

  try {
    const body = request.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return response.status(400).json({ error: "Please complete every field." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return response.status(400).json({ error: "Please enter a valid email address." });
    }

    if (body._honey) {
      return response.status(200).json({ success: true });
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.RESEND_TO_EMAIL || "masnourayman146@gmail.com"],
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#172033">
          <h2>New portfolio message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <div style="white-space:pre-wrap">${escapeHtml(message)}</div>
        </div>
      `
    });

    if (error) {
      console.error("Resend delivery failed:", error);
      return response.status(502).json({ error: "The email could not be sent." });
    }

    return response.status(200).json({ success: true });
  } catch (error) {
    console.error("Resend request failed:", error);
    return response.status(500).json({ error: "An unexpected email error occurred." });
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}
