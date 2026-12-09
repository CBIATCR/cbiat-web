import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { isLocale } from "@/lib/i18n";
import { RecoveryForm } from "./recovery-form";

export default async function NewPassword({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const title = lang === "es" ? "Nueva contraseña" : "Set a new password";
  return <main className="account-page"><div className="account account-narrow">
    <Breadcrumbs lang={lang} parent="cuenta" current={title} />
    <h1>{title}</h1>
    <RecoveryForm lang={lang} />
  </div></main>;
}
