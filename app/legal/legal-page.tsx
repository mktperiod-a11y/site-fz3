import type { ReactNode } from "react";
import { BrandLogo } from "../brand-logo";
import "./legal.css";

export const LEGAL_DATE = "2026.12.28";

export function LegalLinks() {
  return (
    <nav className="legal-links" aria-label="약관과 정책">
      <a href="/terms/">이용약관</a>
      <a href="/privacy/">개인정보 처리방침</a>
    </nav>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="legal-page">
      <header className="site-header" data-place="header">
        <div className="header-inner">
          <BrandLogo href="/" />
          <a className="legal-all" href="/#rankings">
            전체 랭킹 <b>→</b>
          </a>
        </div>
      </header>
      <div className="legal-wrap">
        <div className="legal-head">
          <h1>{title}</h1>
          <p>시행일 {LEGAL_DATE}</p>
        </div>
        <article className="legal-body">{children}</article>
      </div>
      <footer className="legal-footer" data-place="footer">
        <div className="legal-wrap">
          <BrandLogo footer href="/" />
          <LegalLinks />
        </div>
      </footer>
    </main>
  );
}
