"use server";

import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

// Keep recovery separate from any account already signed in on this browser.
function recoveryClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export async function requestRecovery(form: FormData) {
  const lang = form.get("lang") === "en" ? "en" : "es";
  const email = String(form.get("email") ?? "").trim();
  const path = `/${lang}/cuenta/recuperar`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect(path + "?msg=email");
  const { error } = await recoveryClient().auth.resetPasswordForEmail(email, {
    redirectTo: `https://cbiat.org/${lang}/cuenta/nueva-contrasena`,
  });
  if (error && (error.status === 429 || !error.status || error.status >= 500)) redirect(path + "?msg=retry");
  redirect(path + "?msg=sent");
}

export async function finishRecovery(form: FormData) {
  const lang = form.get("lang") === "en" ? "en" : "es";
  const password = String(form.get("password") ?? "");
  if (password.length < 8 || password !== form.get("confirm")) return "password";
  const token = String(form.get("token") ?? "");
  if (!token) return "invalid";
  const client = recoveryClient();
  const { error } = await client.auth.verifyOtp({ token_hash: token, type: "recovery" });
  if (error) return "invalid";
  const result = await client.auth.updateUser({ password });
  await client.auth.signOut({ scope: "local" });
  if (result.error) return "retry";
  redirect(`/${lang}/cuenta?msg=passwordUpdated`);
}
