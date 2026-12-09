import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { isLocale } from "@/lib/i18n";
import { requestRecovery } from "@/app/actions/recovery";

export default async function ForgotPassword({ params, searchParams }: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ msg?: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const es = lang === "es";
  const { msg } = await searchParams;
  const title = es ? "Recuperar contraseña" : "Reset password";
  return <main className="account-page"><div className="account account-narrow">
    <Breadcrumbs lang={lang} parent="cuenta" current={title} />
    <h1>{title}</h1>
    {msg === "sent" ? <p role="status">{es ? "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña." : "If an account exists for that email, you’ll receive a password reset link."}</p> :
      <form className="profile-fields" action={requestRecovery}>
        <input type="hidden" name="lang" value={lang} />
        <p>{es ? "Ingresá el correo que usaste para crear tu cuenta." : "Enter the email you used to create your account."}</p>
        {msg === "retry" && <p role="alert">{es ? "Intentá de nuevo en unos minutos." : "Try again in a few minutes."}</p>}
        {msg === "email" && <p role="alert">{es ? "Ingresá un correo válido." : "Enter a valid email address."}</p>}
        <label>{es ? "Correo" : "Email"}<input type="email" name="email" autoComplete="email" required /></label>
        <button className="button button-dark">{es ? "Enviar enlace" : "Send link"}</button>
      </form>}
    <Link href={`/${lang}/cuenta`}>{es ? "Volver a Mi cuenta" : "Back to my account"}</Link>
  </div></main>;
}
