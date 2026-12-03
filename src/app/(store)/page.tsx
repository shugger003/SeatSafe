import type { Metadata } from "next";
import { headers } from "next/headers";
import { HomePage } from "@/components/home-page";
import { paymentsReady } from "@/lib/moolre";
import { catalogCached, getBenefits, getFaqs, getHomepage, getSteps, getStore, getUseCases, listPublicProducts } from "@/lib/db";
import { ghanaDisplay } from "@/lib/contact";
import { SEARCH_TITLE, shopSearchDescription } from "@/lib/seo";
import { live } from "@/lib/live";
import { isDecember } from "@/lib/season";
import { siteUrl } from "@/lib/safe";

export async function generateMetadata(): Promise<Metadata> {
  const title = SEARCH_TITLE;
  const description = shopSearchDescription();
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: siteUrl() },
    openGraph: { title, description, url: siteUrl(), type: "website" },
  };
}

export default async function Page() {
  await live();
  const festive = isDecember();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const [store, home, benefits, steps, catalog, useCases, faqs] = await Promise.all([
    catalogCached("store", getStore),
    catalogCached("homepage-2", getHomepage),
    catalogCached("benefits", getBenefits),
    catalogCached("steps", getSteps),
    catalogCached("public-products-12", () => listPublicProducts({ pageSize: 12 })),
    catalogCached("use-cases", getUseCases),
    catalogCached("faqs", getFaqs),
  ]);
  return (
    <>
      {store.businessName !== "Brand name" ? (
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: store.businessName,
              url: siteUrl(),
              email: store.email || "Sitsafe3@gmail.com",
              telephone: ghanaDisplay(store.social.whatsapp) || "024 364 6400",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Accra",
                addressCountry: "GH",
              },
            }),
          }}
        />
      ) : null}
      <HomePage
        store={store}
        home={home}
        benefits={benefits.filter((item) => item.published)}
        steps={steps.filter((item) => item.published)}
        products={catalog.products}
        useCases={useCases.filter((item) => item.published)}
        faqs={faqs.filter((item) => item.published).slice(0, 6)}
        paymentsReady={paymentsReady()}
        festive={festive}
      />
    </>
  );
}
