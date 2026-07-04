const API = import.meta.env.VITE_API_URL ?? "";

export async function subscribeNewsletter(email) {
  const res = await fetch(`${API}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Newsletter failed");
  return res.json();
}

export async function sendContact({ name, email, message }) {
  const res = await fetch(`${API}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Contact failed");
  return data;
}
