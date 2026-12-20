import { ALTAIR_FORM_KEY, ALTAIR_ORIGIN } from "@/lib/constants";
import {
  EQUIPMENT_AGE_OPTIONS,
  labelForOption,
  PREFERRED_CONTACT_OPTIONS,
  SERVICE_TYPE_OPTIONS,
  URGENCY_OPTIONS,
} from "@/lib/leads/options";
import type { EstimateLead } from "@/lib/leads/types";

/**
 * Sends the estimate request straight into Altair Operating System as a lead
 * (Altair's Website Form: POST /api/forms/<key>). The owner gets an email
 * from Altair and the lead is in the app, marked Website.
 *
 * Until a form key is set in lib/constants.ts, or whenever Altair can't take
 * it (offline, switched off, a rate limit), the caller falls back to the
 * email draft, so a request is never lost.
 */

export type AltairSendResult =
  | { kind: "sent" }
  /** Altair answered that something the visitor typed needs fixing. */
  | { kind: "invalid"; message: string }
  /** Not set up, unreachable or refused: use the email fallback. */
  | { kind: "unavailable" };

/** This site's service choices in Altair's words. */
const SERVICE_MAP: Record<string, string> = {
  "ac-repair": "repair",
  "furnace-repair": "repair",
  emergency: "repair",
  "hvac-installation": "replace",
  maintenance: "maintenance",
  "indoor-air-quality": "other",
  "not-sure": "not_sure",
};

export function isAltairConnected(): boolean {
  return /^wf_[A-Za-z0-9]{24}$/.test(ALTAIR_FORM_KEY);
}

function campaign(): Record<string, string> {
  try {
    const params = new URLSearchParams(window.location.search);
    const out: Record<string, string> = {};
    for (const name of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = params.get(name);
      if (value) out[name] = value.slice(0, 80);
    }
    return out;
  } catch {
    return {};
  }
}

export async function sendEstimateToAltair(lead: EstimateLead, trap: string): Promise<AltairSendResult> {
  if (!isAltairConnected()) return { kind: "unavailable" };
  const extra = [
    { label: "Service picked", value: labelForOption(SERVICE_TYPE_OPTIONS, lead.serviceType) },
    ...(lead.equipmentAge ? [{ label: "Equipment age", value: labelForOption(EQUIPMENT_AGE_OPTIONS, lead.equipmentAge) }] : []),
    ...(lead.urgency ? [{ label: "Urgency", value: labelForOption(URGENCY_OPTIONS, lead.urgency) }] : []),
    { label: "Prefers", value: labelForOption(PREFERRED_CONTACT_OPTIONS, lead.preferredContact) },
  ];
  const body = {
    name: lead.name.trim(),
    phone: lead.phone.trim(),
    email: lead.email.trim(),
    address: lead.address.trim(),
    service: SERVICE_MAP[lead.serviceType] ?? "other",
    message: lead.symptoms.trim(),
    page_url: typeof window !== "undefined" ? window.location.href : undefined,
    extra,
    company_website: trap,
    ...campaign(),
  };
  try {
    const response = await fetch(`${ALTAIR_ORIGIN}/api/forms/${ALTAIR_FORM_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.ok) return { kind: "sent" };
    if (response.status === 422) {
      const result = (await response.json().catch(() => null)) as { errors?: Record<string, string> } | null;
      const first = result?.errors ? Object.values(result.errors)[0] : null;
      return { kind: "invalid", message: first ?? "A few details need another look." };
    }
    return { kind: "unavailable" };
  } catch {
    return { kind: "unavailable" };
  }
}
