/* page.tsx
   Calculator route with server-rendered metadata and below-fold SEO content.
   Dependencies: AUTO_CALCULATORS, CalculatorClient, calculator.module.css, seo-content.module.css. */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CalculatorClient from "./CalculatorClient";
import { AUTO_CALCULATORS } from "@/lib/auto-calculators";
import type { CalcInputs } from "@/lib/calculators";
import {
  CATEGORY_NAMES,
  generateFormulaExplanation,
  generateHowToSteps,
  generateIntro,
  getLSIKeywords,
} from "@/lib/seo-content";
import seoStyles from "@/styles/seo-content.module.css";

const BASE_URL = "https://buildcalcpro.com";

function parsePrefill(prefill: string | string[] | undefined): CalcInputs {
  if (!prefill) {
    return {};
  }

  const rawValue = Array.isArray(prefill) ? prefill[0] : prefill;

  try {
    return JSON.parse(rawValue) as CalcInputs;
  } catch {
    try {
      return JSON.parse(decodeURIComponent(rawValue)) as CalcInputs;
    } catch {
      return {};
    }
  }
}

export async function generateStaticParams() {
  return AUTO_CALCULATORS.map((calc) => ({
    category: calc.category,
    tool: calc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; tool: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const calculator = AUTO_CALCULATORS.find((item) => item.slug === resolvedParams.tool);
  if (!calculator) return {};

  const title = `${calculator.name} | CivDeck`;
  const description = calculator.description || calculator.desc || "Construction calculator";
  const url = `${BASE_URL}/calculators/${resolvedParams.category}/${calculator.slug}`;

  return {
    title,
    description,
    keywords: getLSIKeywords(calculator).join(", "),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
    },
  };
}

export default async function CalculatorPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string; tool: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const calculator = AUTO_CALCULATORS.find(
    (item) => item.slug === resolvedParams.tool && item.category === resolvedParams.category
  );

  if (!calculator) return notFound();

  const categoryName = CATEGORY_NAMES[resolvedParams.category] || resolvedParams.category;
  const intro = generateIntro(calculator);
  const howToSteps = generateHowToSteps(calculator);
  const formulaExplanation = generateFormulaExplanation(calculator);
  const initialPrefill = parsePrefill(resolvedSearchParams.prefill);

  return (
    <CalculatorClient slug={calculator.slug} categoryName={categoryName} initialPrefill={initialPrefill}>
      <section className={seoStyles.seoContent}>
        <div>
          <h2 className={seoStyles.sectionTitle}>About this calculator</h2>
          <p className={seoStyles.body}>{intro}</p>
        </div>

        <div>
          <h2 className={seoStyles.sectionTitle}>How to use it</h2>
          <div className={seoStyles.body}>
            {howToSteps.map((step) => (
              <p key={step}>{step}</p>
            ))}
          </div>
        </div>

        <div>
          <h2 className={seoStyles.sectionTitle}>Formula</h2>
          <div className={seoStyles.formulaBlock}>{calculator.formula_display}</div>
          <div className={seoStyles.body} style={{ marginTop: "var(--sp-4)" }}>
            {formulaExplanation.split("\n").map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        {calculator.faq?.length ? (
          <div>
            <h2 className={seoStyles.sectionTitle}>Frequently asked questions</h2>
            <div className={seoStyles.faqList}>
              {calculator.faq.map((faq) => (
                <div key={faq.question} className={seoStyles.faqItem}>
                  <div className={seoStyles.faqQuestion}>{faq.question}</div>
                  <div className={seoStyles.faqAnswer}>{faq.answer}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {calculator.related_tools?.length ? (
          <div>
            <h2 className={seoStyles.sectionTitle}>Related tools</h2>
            <div className={seoStyles.relatedGrid}>
              {calculator.related_tools.map((slug) => {
                const related = AUTO_CALCULATORS.find((item) => item.slug === slug);
                if (!related) return null;

                return (
                  <a
                    key={slug}
                    href={`/calculators/${related.category}/${related.slug}`}
                    className={seoStyles.relatedCard}
                  >
                    <strong className={seoStyles.relatedName}>{related.name}</strong>
                    <span className={seoStyles.relatedMeta}>{related.description || related.desc}</span>
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>
    </CalculatorClient>
  );
}
