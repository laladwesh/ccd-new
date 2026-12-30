"use client";

import { useState } from "react";

type Field = { name: string; label: string; type: string; required?: boolean };
type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({
  fields,
  destination,
}: {
  fields: Field[];
  destination: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const body = new URLSearchParams();
    fields.forEach((f) => body.set(f.name, values[f.name] ?? ""));

    try {
      const res = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus("sent");
        setValues({});
      } else {
        setStatus("error");
        setErrorMessage(data?.error ?? "The message could not be sent. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `Couldn't reach the server to send this. You can email ${destination} directly instead.`
      );
    }
  }

  if (status === "sent") {
    return (
      <div style={{ maxWidth: 560 }}>
        <p className="type-body font-semibold text-forest">Thank you — your message has been sent.</p>
        <p className="type-body text-muted mt-2">We'll get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16, maxWidth: 560 }}>
      {fields.map((field) => (
        <label key={field.name} className="type-caption" style={{ display: "block" }}>
          {field.label}
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              required={field.required}
              rows={6}
              style={{ width: "100%", marginTop: 8 }}
              value={values[field.name] ?? ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          ) : (
            <input
              name={field.name}
              type={field.type}
              required={field.required}
              style={{ width: "100%", marginTop: 8, minHeight: 44 }}
              value={values[field.name] ?? ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          )}
        </label>
      ))}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"} style={{ justifySelf: "start" }}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      {status === "error" && (
        <p className="type-caption" style={{ color: "#b3261e" }}>
          {errorMessage}
        </p>
      )}
      <p className="type-caption text-muted">Sent directly to {destination}.</p>
    </form>
  );
}
