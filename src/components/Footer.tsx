import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { CLUB_EMAIL, CLUB_NAME, INSTAGRAM_URL } from "../constants/club";
import { LANGUAGES, LANGUAGE_NAMES, languageFromPath, languagePath, pageFromPath } from "../seo/site";
import { LEGAL_PAGES } from "../config/legal";
import { LEGAL_COPY } from "../content/legal";

const Footer = () => {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const language = languageFromPath(pathname) ?? "es";
  const page = pageFromPath(pathname) ?? "home";
  const copy = LEGAL_COPY[language];
  const homePath = pageFromPath(pathname) === "home" ? "" : languagePath(language);

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <a className="wordmark" href={homePath + "#home"}>
            <img src="/brand-mark.avif" width="44" height="40" alt="" loading="lazy" />
            <span>{CLUB_NAME}</span>
          </a>
          <p>{t("footer.description")}</p>
        </div>
        <div className="footer-links">
          <Link to={languagePath(language, "league")}>{t("nav.league")}</Link>
          <a href={"mailto:" + CLUB_EMAIL}>{t("contact.emailLabel")}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="footer-top" href={homePath + "#home"} aria-label={t("footer.top")}>
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="shell footer-secondary">
        <nav className="footer-legal" aria-label={copy.navigation}>
          {LEGAL_PAGES.map((legalPage) => (
            <Link key={legalPage} to={languagePath(language, legalPage)} aria-current={page === legalPage ? "page" : undefined}>
              {copy.pages[legalPage].title}
            </Link>
          ))}
        </nav>
        <nav className="footer-languages" aria-label={t("nav.language")}>
          {LANGUAGES.map((locale) => (
            <Link key={locale} to={languagePath(locale, page) + (page === "league" ? hash : "")} hrefLang={locale} lang={locale}
              aria-current={locale === language ? "page" : undefined}>
              {LANGUAGE_NAMES[locale]}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
