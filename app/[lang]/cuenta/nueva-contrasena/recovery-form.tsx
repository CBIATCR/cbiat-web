"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { finishRecovery } from "@/app/actions/recovery";
import type { Locale } from "@/lib/i18n";

export function RecoveryForm({ lang }: { lang: Locale }) {
  const es = lang === "es";
  const token = useRef("");
  const [hasToken, setHasToken] = useState<boolean | null>(null);
  useEffect(() => {
    if (location.hash) {
      token.current = new URLSearchParams(location.hash.slice(1)).get("token_hash") ?? "";
      history.replaceState(history.state, "", location.pathname + location.search);
    }
    const present = Boolean(token.current);
    queueMicrotask(() => setHasToken(present));
  }, []);
  const [status, submit, pending] = useActionState(async (_previous: string, form: FormData) => {
    form.set("token", token.current);
    return finishRecovery(form);
  }, "");
  if (hasToken === null) return null;
  if (!hasToken || status === "invalid" || status === "retry") return <>
    <p role="alert">{status === "retry"
      ? (es ? "No se pudo guardar la contraseña. Solicitá otro enlace para volver a intentar." : "Your password could not be saved. Request another link to try again.")
      : (es ? "El enlace es inválido, venció o ya fue utilizado." : "This link is invalid, expired, or already used.")}</p>
    <Link href={`/${lang}/cuenta/recuperar`}>{es ? "Solicitar otro enlace" : "Request another link"}</Link>
  </>;
  return <form className="profile-fields" action={submit}>
    <input type="hidden" name="lang" value={lang} />
    <p>{es ? "Usá al menos 8 caracteres." : "Use at least 8 characters."}</p>
    {status === "password" && <p role="alert">{es ? "Verificá que ambas contraseñas coincidan y tengan al menos 8 caracteres." : "Use matching passwords of at least 8 characters."}</p>}
    <label>{es ? "Nueva contraseña" : "New password"}<input type="password" name="password" autoComplete="new-password" minLength={8} required /></label>
    <label>{es ? "Confirmar contraseña" : "Confirm password"}<input type="password" name="confirm" autoComplete="new-password" minLength={8} required /></label>
    <button disabled={pending} className="button button-dark">{es ? "Guardar contraseña" : "Save password"}</button>
  </form>;
}
