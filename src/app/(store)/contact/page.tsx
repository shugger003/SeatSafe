import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ghanaDisplay } from "@/lib/contact";
import { catalogCached, getStore } from "@/lib/db";
import { safeHref } from "@/lib/safe";

export async function generateMetadata(): Promise<Metadata> {
  const store = await catalogCached("store", getStore);
  const whatsapp = safeHref(store.social.whatsapp);
  const description = whatsapp
    ? `WhatsApp ${ghanaDisplay(whatsapp)} for questions.${store.phone ? ` Calls only ${store.phone}.` : ""}`
    : "Message ASAS SitSafe.";
  return { title: "Contact", description, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const store = await catalogCached("store", getStore);
  const whatsapp = safeHref(store.social.whatsapp);
  const published = Boolean(store.email || store.phone || store.address || store.supportHours || whatsapp);
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-5xl">Contact</h1>
        <p className="mt-4 text-muted">Send questions on WhatsApp. The other number is for calls only.</p>
        {published ? (
          <dl className="mt-6 space-y-3 text-sm">
            {whatsapp ? <div><dt className="font-medium">WhatsApp for questions</dt><dd><a href={whatsapp}>{ghanaDisplay(whatsapp)}</a></dd></div> : null}
            {store.phone ? <div><dt className="font-medium">Calls only</dt><dd><a href={`tel:${store.phone.replace(/\s+/g, "")}`}>{store.phone}</a></dd></div> : null}
            {store.email ? <div><dt className="font-medium">Email</dt><dd><a href={`mailto:${store.email}`}>{store.email}</a></dd></div> : null}
            {store.address ? <div><dt className="font-medium">Address</dt><dd>{store.address}</dd></div> : null}
            {store.supportHours ? <div><dt className="font-medium">Hours</dt><dd>{store.supportHours}</dd></div> : null}
          </dl>
        ) : (
          <p className="mt-4 text-muted">Send us a message and we will reply.</p>
        )}
      </div>
      <ContactForm />
    </div>
  );
}
