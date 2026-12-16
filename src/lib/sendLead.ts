// Отправка заявки с сайта в CRM.
export type LeadKind = "concierge" | "coop_private" | "coop_business" | "vacancy" | "chat" | "shop" | "bonus" | "other";

type Lead = {
  kind: LeadKind;
  name?: string;
  phone?: string;
  company?: string;
  details?: Record<string, unknown>;
};

function postLead(lead: Lead) {
  return fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, details: { ...(lead.details || {}), page: window.location.pathname } }),
    keepalive: true,
  });
}

export async function sendLead(lead: Lead): Promise<boolean> {
  try {
    return (await postLead(lead)).ok;
  } catch {
    return false;
  }
}

export async function sendOrder(lead: Omit<Lead, "kind">): Promise<string | null> {
  try {
    const response = await postLead({ ...lead, kind: "shop" });
    if (!response.ok) return null;
    const result = await response.json();
    return typeof result.id === "string" && result.id ? result.id : null;
  } catch {
    return null;
  }
}
