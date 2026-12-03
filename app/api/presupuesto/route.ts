import { validatePresupuesto, type FieldErrors } from "@/lib/presupuesto";
import { buildWaUrl } from "@/lib/whatsapp";

type PresupuestoResponse = {
  ok: boolean;
  stored: boolean;
  waUrl: string | null;
  errors?: FieldErrors;
};

function respond(body: PresupuestoResponse, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    raw = undefined;
  }

  const { value, errors } = validatePresupuesto(raw);
  if (!value) {
    return respond({ ok: false, stored: false, waUrl: null, errors }, 400);
  }

  const waUrl = buildWaUrl(value);
  const webhook = process.env.SHEET_WEBHOOK_URL?.trim();
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("SHEET_WEBHOOK_URL no está configurada: el pedido no se guardó ni avisó a los dueños.");
    }
    return respond({ ok: true, stored: false, waUrl }, 200);
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...value,
        secret: process.env.SHEET_WEBHOOK_SECRET ?? "",
      }),
      cache: "no-store",
    });

    let scriptOk: unknown;
    try {
      const payload: unknown = await res.json();
      if (payload && typeof payload === "object" && "ok" in payload) {
        scriptOk = payload.ok;
      }
    } catch {
      scriptOk = undefined;
    }

    if (!res.ok || scriptOk === false) {
      return respond({ ok: false, stored: false, waUrl }, 502);
    }

    return respond({ ok: true, stored: true, waUrl }, 200);
  } catch {
    return respond({ ok: false, stored: false, waUrl }, 502);
  }
}
