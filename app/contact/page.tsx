import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to the RunPDFs team using the contact form.",
  alternates: siteUrl ? { canonical: "/contact" } : undefined,
};

export default function ContactPage() {
  return (
    <main className="contact-page">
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

      <section className="section-shell contact-content" aria-labelledby="contact-heading">
        <Link className="back-link" href="/">← RunPDFs home</Link>
        <div className="contact-intro">
          <p className="eyebrow">We’re happy to hear from you</p>
          <h1 id="contact-heading">Contact RunPDFs</h1>
          <p>Send a question, report a problem, or share feedback about the website and its PDF tools.</p>
        </div>
        <ContactForm />
      </section>

      <footer className="simple-footer">
        <div className="section-shell footer-bottom">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span>run<span className="brand-accent">pdfs</span></span>
          </Link>
          <span>Browser-side PDF tools · More tools are in development</span>
          <Link href="/privacy">Privacy notice</Link>
          <Link href="/#tools">Explore all free tools ↗</Link>
        </div>
      </footer>
    </main>
  );
}
