import { useEffect, useRef, useState, type Ref } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Clock3, MapPin } from "lucide-react";
import { CLUB_NAME } from "../constants/club";
import { LEAGUE_COPY } from "../content/league";
import { useLeague } from "../hooks/useLeague";
import { languagePath, type SiteLanguage } from "../seo/site";
import type { LeagueFixture, LeagueStanding } from "../types/league";

const locale = { es: "es-ES", ca: "ca-ES", en: "en-GB" };
const barcelonaDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" });
const barcelonaTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const complete = (fixture: LeagueFixture) => fixture.won !== null && fixture.lost !== null;
const fixtureRowId = (id: string) => `league-fixture-${id}`;
const views = [
  { section: "calendar", label: "agenda", id: "league-calendar" },
  { section: "results", label: "results", id: "league-results" },
  { section: "standings", label: "standings", id: "league-standings" },
] as const;

function teamCategory(label: string | null) {
  const name = label?.normalize("NFD").replace(/\p{M}/gu, "") ?? "";
  const women = /\b(?:femenin[oa]s?|femeni(?:nes|ns)?|women|female)\b/i.test(name);
  const men = /\b(?:masculin[oa]s?|masculi(?:nes|ns)?|men|male)\b/i.test(name);
  if (women === men) return undefined;
  return women ? "women" : "men";
}

function FixtureScore({ fixture, language }: { fixture: LeagueFixture; language: SiteLanguage }) {
  const copy = LEAGUE_COPY[language];
  const club = { label: "BnR", name: CLUB_NAME, score: fixture.won, isClub: true };
  const rival = { label: copy.rival, name: fixture.opponent, score: fixture.lost, isClub: false };
  const sides = fixture.host === "away" ? [rival, club] : [club, rival];
  const ordered = fixture.host === "away" || fixture.host === "home";
  return <>
    <span className="sr-only">{`${copy.games}. ${sides.map(({ name, score }) => `${name}: ${score ?? copy.pending}.`).join(" ")}`}</span>
    <span className={ordered ? "fixture-score fixture-score-ordered" : "fixture-score"} aria-hidden="true">
      {sides.map(({ label, score, isClub }) => <span className="fixture-score-side" key={label}>
        <span className="fixture-score-label">{label}</span>
        <span className={isClub ? "fixture-score-club" : undefined}>{score ?? "—"}</span>
      </span>)}
    </span>
  </>;
}

function FixtureShortcut({ fixture, language, isResult, onOpen }: {
  fixture: LeagueFixture; language: SiteLanguage; isResult?: boolean; onOpen: () => void;
}) {
  const copy = LEAGUE_COPY[language];
  const date = new Intl.DateTimeFormat(locale[language], { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  return <button type="button" className="league-shortcut" data-team-category={teamCategory(fixture.team)} onClick={onOpen}>
    <span className="league-shortcut-label">{isResult ? copy.latestResult : copy.nextFixture}</span>
    <ArrowRight className="league-shortcut-arrow" size={18} aria-hidden="true" />
    <span className="league-shortcut-opponent">{fixture.opponent}</span>
    <span className="league-shortcut-details">
      <span className="fixture-team league-shortcut-team">{fixture.team}</span>
      {isResult ? <FixtureScore fixture={fixture} language={language} /> : <span className="league-shortcut-time">
        <time dateTime={fixture.date}>{date.format(new Date(fixture.date))}</time>
        {fixture.time && <time dateTime={fixture.time}>{fixture.time}</time>}
        {fixture.host && <span className="fixture-host">{fixture.host === "home" ? copy.homeSide : copy.awaySide}</span>}
      </span>}
    </span>
  </button>;
}

function Fixture({ fixture, language, today }: { fixture: LeagueFixture; language: SiteLanguage; today: string }) {
  const copy = LEAGUE_COPY[language];
  const status = fixture.status ?? (complete(fixture) ? "final" : fixture.date < today ? "pendingResult" : "scheduled");
  const hasScore = status !== "cancelled" && (fixture.won !== null || fixture.lost !== null);
  const showVenue = status !== "final";
  const location = [fixture.venue, fixture.address].filter(Boolean).join(" · ");
  const lineup = fixture.pairs.flatMap((pair, index) => pair?.trim() ? [{ pair, number: index + 1 }] : []);
  const expandable = showVenue || fixture.phase || lineup.length > 0;
  const summary = <>
    <span className="fixture-identity">
      <span className="fixture-team">{fixture.team}</span>
      <span className="fixture-opponent"><span className="fixture-vs">{copy.vs} </span>{fixture.opponent}</span>
    </span>
    <span className="fixture-facts">
      <span className="fixture-meta">
        {fixture.round && <span>{copy.round} {fixture.round}</span>}
        <span className="fixture-time">
          <Clock3 size={15} aria-hidden="true" />
          {fixture.time ? <time dateTime={fixture.time}>{fixture.time}</time> : copy.timePending}
        </span>
        {fixture.host && <span className="fixture-host">{fixture.host === "home" ? copy.homeSide : copy.awaySide}</span>}
      </span>
      <span className="fixture-outcome">
        {(!hasScore || status !== "final") && <span className="fixture-status" data-status={status}>{copy[status]}</span>}
        {hasScore && <FixtureScore fixture={fixture} language={language} />}
      </span>
    </span>
  </>;
  return (
    <li className={hasScore ? "league-fixture fixture-with-score" : "league-fixture"} data-team-category={teamCategory(fixture.team)}>
      {expandable ? <details className="fixture-details" id={fixtureRowId(fixture.id)}>
        <summary className="fixture-summary">
          {summary}
          <ChevronDown className="fixture-chevron" size={18} aria-hidden="true" />
        </summary>
        <div className="fixture-extra">
          {fixture.phase && <p className="fixture-phase">{fixture.phase}</p>}
          {showVenue && <div className="fixture-location">
            <p className="fixture-venue"><MapPin size={16} aria-hidden="true" /><span>{location || copy.venuePending}</span></p>
            {location && <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`} target="_blank" rel="noopener noreferrer">
              {copy.directions}<ArrowUpRight size={15} aria-hidden="true" />
            </a>}
          </div>}
          {lineup.length > 0 && <>
            <p className="fixture-lineup-label">{copy.lineup}</p>
            <dl className="fixture-lineup">
              {lineup.map(({ pair, number }) => <div key={number}><dt>{copy.pair} {number}</dt><dd>{pair}</dd></div>)}
            </dl>
          </>}
        </div>
      </details> : <div className="fixture-summary" id={fixtureRowId(fixture.id)} tabIndex={-1}>{summary}</div>}
    </li>
  );
}

function FixtureList({ fixtures, language, today }: { fixtures: LeagueFixture[]; language: SiteLanguage; today: string }) {
  const days = new Map<string, LeagueFixture[]>();
  for (const fixture of fixtures) {
    const sameDay = days.get(fixture.date);
    if (sameDay) sameDay.push(fixture);
    else days.set(fixture.date, [fixture]);
  }
  const dateFormat = new Intl.DateTimeFormat(locale[language], { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  return <div className="league-days">{[...days].map(([date, group]) => (
    <div className="league-day" key={date}>
      <time className="league-day-label" id={`league-day-${date}`} dateTime={date}>{dateFormat.format(new Date(date))}</time>
      <ul className="league-fixtures" role="list" aria-labelledby={`league-day-${date}`}>
        {group.map((fixture) => <Fixture key={fixture.id} fixture={fixture} language={language} today={today} />)}
      </ul>
    </div>
  ))}</div>;
}

function MonthPager({ language, months, month, onSelect }: {
  language: SiteLanguage; months: string[]; month: string; onSelect: (month: string) => void;
}) {
  const copy = LEAGUE_COPY[language];
  const index = months.indexOf(month);
  const previous = months[index - 1];
  const next = months[index + 1];
  const monthFormat = new Intl.DateTimeFormat(locale[language], { month: "long", year: "numeric", timeZone: "UTC" });
  return <div className="league-pager">
    <button type="button" aria-label={copy.previousMonth} aria-disabled={!previous} onClick={() => previous && onSelect(previous)}>
      <ChevronLeft size={19} aria-hidden="true" />
    </button>
    <select aria-label={copy.month} value={month} onChange={(event) => onSelect(event.target.value)}>
      {months.map((value) => <option key={value} value={value}>{monthFormat.format(new Date(`${value}-01`))}</option>)}
    </select>
    <button type="button" aria-label={copy.nextMonth} aria-disabled={!next} onClick={() => next && onSelect(next)}>
      <ChevronRight size={19} aria-hidden="true" />
    </button>
    <span className="sr-only" role="status">{monthFormat.format(new Date(`${month}-01`))}</span>
  </div>;
}

function Standings({ rows, language }: { rows: LeagueStanding[]; language: SiteLanguage }) {
  const copy = LEAGUE_COPY[language];
  const groups = new Map<string, LeagueStanding[]>();
  for (const row of rows) {
    const key = JSON.stringify([row.competition, row.category, row.group]);
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  return <>{[...groups].map(([key, group]) => {
    const label = [group[0].competition, group[0].category, group[0].group].filter(Boolean).join(" · ");
    return <div className="league-table-wrap" key={key} role="region" aria-label={label || copy.standings} tabIndex={0}>
      <table className="league-table">
        <caption data-team-category={teamCategory(group[0].category)}>{label || copy.standings}</caption>
        <thead><tr>{[copy.position, copy.club, copy.points, copy.played, copy.won, copy.lost].map((title) => <th scope="col" key={title}>{title}</th>)}</tr></thead>
        <tbody>{[...group].sort((a, b) => a.position - b.position).map((row, index) => <tr key={index}>
          <td>{row.position}</td><th scope="row">{row.team}</th>{[row.points, row.played, row.won, row.lost].map((value, cell) => <td key={cell}>{value ?? "—"}</td>)}
        </tr>)}</tbody>
      </table>
    </div>;
  })}<p className="league-table-hint">{copy.scrollTable}</p><p className="league-note">{copy.standingsNote}</p></>;
}

export default function LeaguePage({ language, headingRef }: { language: SiteLanguage; headingRef?: Ref<HTMLHeadingElement> }) {
  const copy = LEAGUE_COPY[language];
  const { state, retry } = useLeague();
  const { hash, key, search } = useLocation();
  const navigate = useNavigate();
  const [team, setTeam] = useState("");
  const [pickedMonths, setPickedMonths] = useState({ calendar: "", results: "" });
  const navigationRef = useRef<HTMLElement>(null);
  const sectionHeadingRef = useRef<HTMLHeadingElement>(null);
  const requestedFixture = useRef<string | null>(null);
  const data = state.status === "ready" ? state.data : null;
  const ready = data !== null;
  const view = views.find(({ id }) => hash === `#${id}`) ?? views[0];
  const { section, id } = view;
  const isCalendar = section === "calendar";
  const now = new Date();
  const today = barcelonaDate.format(now);
  const currentTime = barcelonaTime.format(now);
  const teams = [...new Set(data?.fixtures.map((fixture) => fixture.team) ?? [])];
  const selectedTeam = teams.includes(team) ? team : "";
  const upcoming: LeagueFixture[] = [];
  const results: LeagueFixture[] = [];
  for (const fixture of data?.fixtures ?? []) {
    if (selectedTeam && fixture.team !== selectedTeam) continue;
    if (!complete(fixture) && (fixture.date >= today || fixture.status === "postponed")) upcoming.push(fixture);
    else results.push(fixture);
  }
  upcoming.sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "99").localeCompare(b.time ?? "99"));
  results.sort((a, b) => b.date.localeCompare(a.date) || (b.time ?? "").localeCompare(a.time ?? ""));
  const fixtures = isCalendar ? upcoming : section === "results" ? results : [];
  const nextFixture = upcoming.find((fixture) => !fixture.status && (fixture.date > today ||
    (fixture.date === today && (!fixture.time || fixture.time >= currentTime))));
  const latestResult = results.find((fixture) => fixture.date <= today && complete(fixture) && !fixture.status);
  const months = [...new Set(fixtures.map((fixture) => fixture.date.slice(0, 7)))].sort();
  const pickedMonth = section === "standings" ? "" : pickedMonths[section];
  const firstDatedFixture = isCalendar ? upcoming.find((fixture) => fixture.date >= today) : undefined;
  const latestMonth = months[months.length - 1];
  const month = months.includes(pickedMonth) ? pickedMonth : firstDatedFixture?.date.slice(0, 7) ?? latestMonth;
  const visibleFixtures = month ? fixtures.filter((fixture) => fixture.date.startsWith(month)) : [];
  const season = data?.season;
  const seasonLabel = season?.startsOn && season?.endsOn ? `${season.startsOn.slice(0, 4)}–${season.endsOn.slice(2, 4)}` : null;

  useEffect(() => {
    if (ready && hash === `#${id}`) {
      const fixtureId = requestedFixture.current;
      requestedFixture.current = null;
      const row = fixtureId ? document.getElementById(fixtureRowId(fixtureId)) : null;
      if (row) {
        if (row instanceof HTMLDetailsElement) row.open = true;
        const target = row.querySelector("summary") ?? row;
        target.scrollIntoView?.({ block: "start", behavior: "instant" });
        target.focus({ preventScroll: true });
        return;
      }
      navigationRef.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
      sectionHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [ready, hash, id, key]);

  function openFixture(fixture: LeagueFixture, view: typeof views[0] | typeof views[1]) {
    requestedFixture.current = fixture.id;
    setPickedMonths((previous) => ({ ...previous, [view.section]: fixture.date.slice(0, 7) }));
    const targetHash = `#${view.id}`;
    void navigate({ search, hash: targetHash }, { replace: hash === targetHash });
  }

  return <div className="league-page" id="league-top">
    <header className="league-heading">
      <div className="shell league-heading-inner">
        <div className="league-heading-title">
          <div className="league-heading-meta">
            <Link className="text-link league-back" to={languagePath(language)}><ArrowLeft size={17} aria-hidden="true" />{copy.home}</Link>
            {seasonLabel && <p className="league-season">{copy.season} {seasonLabel}</p>}
          </div>
          <h1 ref={headingRef} tabIndex={-1}>{copy.title}</h1>
        </div>
        {(nextFixture || latestResult) && <div className="league-shortcuts">
          {nextFixture && <FixtureShortcut fixture={nextFixture} language={language} onOpen={() => openFixture(nextFixture, views[0])} />}
          {latestResult && <FixtureShortcut fixture={latestResult} language={language} isResult onOpen={() => openFixture(latestResult, views[1])} />}
        </div>}
      </div>
    </header>
    <div className="shell league-content">
      {data && <nav ref={navigationRef} className="league-sections" aria-label={copy.title}>
        {views.map((item) => <Link key={item.id} to={{ hash: `#${item.id}` }} aria-current={item.id === id ? "location" : undefined}>
          {copy[item.label]}
        </Link>)}
      </nav>}
      <div role="status" className="league-load-state">
        {state.status === "loading" && <div className="league-loading"><p>{copy.loading}</p><div className="league-loading-card" aria-hidden="true"><span /><span /><span /></div></div>}
        {state.status === "unpublished" && <p>{copy.notPublished}</p>}
        {state.status === "ready" && state.refreshError && <p>{copy.refreshError}</p>}
      </div>
      {state.status === "error" && <div className="league-error" role="alert"><p>{copy.unavailable}</p><button className="button button-primary" type="button" onClick={retry}>{copy.retry}</button></div>}
      {data && <section className="league-section" id={id} aria-labelledby={`${id}-title`}>
        <h2 id={`${id}-title`} ref={sectionHeadingRef} tabIndex={-1}>{copy[section]}</h2>
        {section === "standings" ? (
          data.standings.length ? <Standings rows={data.standings} language={language} /> : <p className="league-empty">{copy.emptyStandings}</p>
        ) : <>
          {teams.length > 0 && <div className="league-controls">
            <div className="league-filter">
              <label htmlFor="league-team">{copy.teams}</label>
              <select id="league-team" value={selectedTeam} onChange={(event) => setTeam(event.target.value)}>
                <option value="">{copy.allTeams}</option>
                {teams.map((name) => <option key={name}>{name}</option>)}
              </select>
            </div>
            {month && <MonthPager language={language} months={months} month={month}
              onSelect={(value) => setPickedMonths((previous) => ({ ...previous, [section]: value }))} />}
          </div>}
          {visibleFixtures.length ? <FixtureList fixtures={visibleFixtures} language={language} today={today} /> : (
            <p className="league-empty">{isCalendar ? copy.emptyCalendar : copy.emptyResults}</p>
          )}
        </>}
      </section>}
    </div>
  </div>;
}
