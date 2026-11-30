import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How the RunPDFs preview handles PDF files, contact form messages, and third-party services.",
  alternates: siteUrl ? { canonical: "/privacy" } : undefined,
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="RunPDFs home">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span>run<span className="brand-accent">pdfs</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/#tools">Free tools</Link>
            <Link href="/#departments">For professionals</Link>
            <Link href="/#how-it-works">How it works</Link>
          </nav>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu">Menu <span aria-hidden="true">⌄</span></summary>
            <nav aria-label="Mobile navigation">
              <Link href="/#tools">Free tools</Link>
              <Link href="/#departments">For professionals</Link>
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </details>
          <Link className="button button-dark header-cta" href="/">RunPDFs home <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <article className="section-shell privacy-content">
        <Link className="back-link" href="/">← RunPDFs home</Link>
        <p className="eyebrow">Privacy in plain English</p>
        <h1>Privacy notice</h1>
        <p className="privacy-updated">This notice describes the current RunPDFs website preview and its contact form.</p>

        <section>
          <h2>PDF files</h2>
          <p>
            The available PDF tools process selected documents in your browser; the tools do not upload the PDF
            contents to RunPDFs. OCR features may download their worker and language files from jsDelivr. That
            request is separate from your document, and the provider may receive ordinary connection information
            such as your IP address.
          </p>
        </section>

        <section>
          <h2>Contact form</h2>
          <p>
            If you send a message, the name, reply email, subject, and message you enter are sent to Formspree
            for processing and delivery. Formspree may also process technical information such as your IP address
            for security and service operation. Read the{" "}
            <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">
              Formspree Privacy Policy
            </a>{" "}
            for details about its handling, storage, and processing locations. Avoid including passwords, payment
            details, or sensitive document contents in a message.
          </p>
        </section>

        <section>
          <h2>Advertising and analytics</h2>
          <p>
            The RunPDFs application currently has no advertising or analytics integration. If these services are
            added, this notice and any required consent controls will be updated before they are enabled.
          </p>
        </section>

        <p className="privacy-contact-link">
          Questions about this notice? <Link href="/contact">Use the contact form</Link>.
        </p>
      </article>

      <footer className="simple-footer">
        <div className="section-shell footer-bottom">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span>run<span className="brand-accent">pdfs</span></span>
          </Link>
          <span>Browser-side PDF tools · More tools are in development</span>
          <Link href="/contact">Contact</Link>
          <Link href="/#tools">Explore all free tools ↗</Link>
        </div>
      </footer>
    </main>
  );
}
