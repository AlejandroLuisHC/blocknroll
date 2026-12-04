import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { LeagueData } from "../types/league";
import type { SiteLanguage } from "../seo/site";
let LeaguePage: typeof import("./LeaguePage").default;
beforeEach(async () => { vi.resetModules(); LeaguePage = (await import("./LeaguePage")).default; });

const base = { date: "2099-11-21", time: null, venue: null, address: null, won: null, lost: null, pairs: [null, null, null], status: null, round: null, phase: null };
const data: LeagueData = {
  season: { startsOn: "2026-09", endsOn: "2027-09" }, standings: [],
  fixtures: [
    { ...base, id: "1", team: "Femenino", opponent: "Club de prueba Norte", host: "home" },
    { ...base, id: "2", team: "Masculino", opponent: "Club de prueba Sur", date: "2020-11-21", won: 0, lost: 3, round: "1" },
    { ...base, id: "3", team: "Femenino", opponent: "Club pendiente", date: "2020-11-22" },
  ],
};
function show(path = "/liga-clubes", language: SiteLanguage = "es") {
  const router = createMemoryRouter([{ path: "*", element: <LeaguePage language={language} /> }], { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}
afterEach(() => vi.restoreAllMocks());

it("filters teams, distinguishes pending scores from zero, and hides empty lineups", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json(data));
  const user = userEvent.setup();
  show();
  const agenda = await screen.findByRole("region", { name: "Próximos encuentros" });
  const fixture = within(agenda).getByText("Club de prueba Norte").closest("li")!;
  expect(within(fixture).getByText("Local")).toBeVisible();
  expect(within(fixture).queryByText(/Jornada/)).not.toBeInTheDocument();
  await user.click(within(fixture).getByText("Club de prueba Norte"));
  expect(fixture.querySelector("details")).toHaveAttribute("open");
  expect(within(fixture).queryByText("Alineación de Block n’ Roll")).not.toBeInTheDocument();
  expect(within(fixture).queryByRole("term")).not.toBeInTheDocument();
  expect(within(fixture).queryByText("Pendiente")).not.toBeInTheDocument();

  await user.click(screen.getByRole("link", { name: "Resultados" }));
  const results = within(screen.getByRole("region", { name: "Resultados" }));
  const result = results.getByText("Partidos. Block n’ Roll: 0. Club de prueba Sur: 3.");
  expect(results.getByText("Jornada 1")).toBeInTheDocument();
  expect(result.parentElement?.querySelector(".fixture-score")).toHaveAttribute("aria-hidden", "true");
  expect(screen.getByText("Resultado pendiente")).toBeInTheDocument();
  expect(results.queryByText("Club de prueba Norte")).not.toBeInTheDocument();
  await user.selectOptions(screen.getByRole("combobox", { name: "Equipo" }), "Femenino");
  expect(screen.queryByText("Club de prueba Sur")).not.toBeInTheDocument();
  await user.click(screen.getByRole("link", { name: "Agenda" }));
  expect(screen.getByRole("combobox", { name: "Equipo" })).toHaveValue("Femenino");
  await user.click(screen.getByRole("link", { name: "Clasificación" }));
  expect(screen.getByText("La clasificación está pendiente de publicación.")).toBeInTheDocument();
});

it.each([
  { team: "1ª catalana femenino", pairs: [null, "Pareja ficticia"], published: "Pareja 2" },
  { team: "2ª nacional masculino", pairs: [" ", null, "Pareja ficticia"], published: "Pareja 3" },
])("displays only published pairs in their original slots for $team", async ({ team, pairs, published }) => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: [
    { ...base, id: "lineup", team, opponent: "Club ficticio", pairs },
  ] }));
  const user = userEvent.setup();
  show();
  const agenda = await screen.findByRole("region", { name: "Próximos encuentros" });
  const opponent = within(agenda).getByText("Club ficticio");
  const fixture = opponent.closest("li")!;
  await user.click(opponent);
  expect(fixture.querySelector("details")).toHaveAttribute("open");
  expect(within(fixture).getByText("Alineación de Block n’ Roll")).toBeVisible();
  expect(within(fixture).getByRole("term")).toHaveTextContent(published);
  expect(within(fixture).getByText("Pareja ficticia")).toBeInTheDocument();
  expect(within(fixture).queryByText("Pendiente")).not.toBeInTheDocument();
});

it("marks only explicit women's or men's team labels, including Catalan and English names", async () => {
  const teams = [
    { name: "1ª Catalana Femenina", category: "women" },
    { name: "2ª Nacional Masculino", category: "men" },
    { name: "Equip femení", category: "women" },
    { name: "Men’s team", category: "men" },
    { name: "Equipo femenino y masculino", category: null },
    { name: "Equipo de prueba", category: null },
  ];
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: teams.map(({ name }, index) => ({
    ...base, id: String(index), team: name, opponent: "Club " + index,
  })) }));
  show();
  const agenda = within(await screen.findByRole("region", { name: "Próximos encuentros" }));
  for (const { name, category } of teams) {
    const fixture = agenda.getByText(name, { selector: ".fixture-team" }).closest("li");
    expect(fixture?.getAttribute("data-team-category")).toBe(category);
  }
});

it("shows a recoverable error and can retry", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce(Response.json(data));
  const user = userEvent.setup();
  show();
  await screen.findByRole("alert");
  await user.click(screen.getByRole("button", { name: "Volver a intentar" }));
  expect(await screen.findByRole("button", { name: /Próximo encuentro.*Club de prueba Norte/ })).toBeVisible();
});

it("distinguishes a missing publication from a request failure", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 204 }));
  show();
  expect(await screen.findByText("El calendario de la liga está pendiente de publicación.")).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it("shows an empty published season without inventing fixtures or standings", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ fixtures: [], standings: [], season: { startsOn: null, endsOn: null } }));
  const user = userEvent.setup();
  show();
  expect(await screen.findByText("No hay próximos encuentros publicados para esta selección.")).toBeInTheDocument();
  await user.click(screen.getByRole("link", { name: "Resultados" }));
  expect(screen.getByText("Todavía no hay encuentros disputados para esta selección.")).toBeInTheDocument();
  await user.click(screen.getByRole("link", { name: "Clasificación" }));
  expect(screen.getByText("La clasificación está pendiente de publicación.")).toBeInTheDocument();
  expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  expect(screen.queryByText(/Temporada/)).not.toBeInTheDocument();
});

it("keeps postponed fixtures in the agenda and displays partial scores, directions and lineups", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: [
    { ...base, id: "postponed", team: "Equipo ficticio", opponent: "Club aplazado", date: "2020-11-21", status: "postponed", won: null, lost: 2, host: "away",
      time: "10:30", venue: "Pista ficticia", address: "Dirección ficticia", phase: "Fase de prueba", round: "2", pairs: ["Pareja ficticia", null, null] },
    { ...base, id: "partial", team: "Equipo ficticio", opponent: "Club parcial", won: 1, lost: null, round: "3" },
    { ...base, id: "cancelled", team: "Equipo ficticio", opponent: "Club cancelado", date: "2020-11-20", status: "cancelled", won: 0, lost: 3 },
  ] }));
  const user = userEvent.setup();
  show();
  expect(await screen.findByText("Partidos. Block n’ Roll: 1. Club parcial: Pendiente.")).toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "Mes" })).toHaveValue("2099-11");
  await user.click(screen.getByRole("button", { name: "Mes anterior" }));
  const opponent = screen.getByText("Club aplazado");
  const fixture = opponent.closest("li")!;
  const agenda = screen.getByRole("region", { name: "Próximos encuentros" });
  expect(within(agenda).getByText("Aplazado")).toBeInTheDocument();
  expect(within(fixture).getByText("Fase de prueba")).not.toBeVisible();
  await user.click(opponent);
  expect(within(fixture).getByText("Fase de prueba")).toBeVisible();
  const metadata = within(fixture).getByText("Jornada 2").parentElement!;
  expect(within(metadata).getByText("10:30")).toBeInTheDocument();
  expect(within(fixture).getByText("Partidos. Club aplazado: 2. Block n’ Roll: Pendiente.")).toBeInTheDocument();
  expect(fixture.querySelector(".fixture-score-club")).toHaveTextContent("—");
  expect(within(fixture).getByRole("link", { name: "Cómo llegar" })).toHaveAttribute("href", "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Pista ficticia · Dirección ficticia"));
  expect(within(fixture).getByText("Pareja ficticia")).toBeInTheDocument();
  await user.click(screen.getByRole("link", { name: "Resultados" }));
  const cancelled = screen.getByText("Club cancelado").closest("li")!;
  expect(within(cancelled).getByText("Cancelado")).toBeInTheDocument();
  expect(within(cancelled).queryByText(/Partidos\. Block n’ Roll:/)).not.toBeInTheDocument();
});

it("groups published standings and orders positions while distinguishing zero from pending statistics", async () => {
  const standing = { competition: "Competición de prueba", category: "Femenina", group: "Grupo de prueba", played: null, won: null, lost: null };
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, standings: [
    { ...standing, team: "Club segundo", position: 2, points: null },
    { ...standing, team: "Club primero", position: 1, points: 0 },
    { ...standing, team: "Club sin grupo", position: 1, points: null, competition: null, category: null, group: null },
  ] }));
  show("/liga-clubes#league-standings");
  const table = await screen.findByRole("table", { name: "Competición de prueba · Femenina · Grupo de prueba" });
  expect(table.querySelector("caption")).toHaveAttribute("data-team-category", "women");
  const rows = within(table).getAllByRole("row");
  expect(within(rows[1]).getByRole("rowheader")).toHaveTextContent("Club primero");
  expect(within(rows[1]).getByRole("cell", { name: "0" })).toBeInTheDocument();
  expect(within(rows[2]).getByRole("rowheader")).toHaveTextContent("Club segundo");
  expect(within(rows[2]).getAllByRole("cell", { name: "—" })).toHaveLength(4);
  const uncategorized = screen.getByRole("table", { name: "Clasificación" });
  expect(uncategorized).toHaveTextContent("Club sin grupo");
  expect(uncategorized.querySelector("caption")).not.toHaveAttribute("data-team-category");
});

it("links directly to results and retains the agenda month across browser history", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: [
    ...data.fixtures,
    { ...base, id: "4", team: "Masculino", opponent: "Club de diciembre", date: "2099-12-01" },
    { ...base, id: "5", team: "Femenino", opponent: "Club de diciembre B", date: "2099-12-01" },
    { ...base, id: "6", team: "Femenino", opponent: "Club de febrero", date: "2100-02-01" },
  ] }));
  const user = userEvent.setup();
  const router = show("/liga-clubes#league-results");
  expect(await screen.findByRole("heading", { name: "Resultados" })).toHaveFocus();
  expect(screen.getByRole("link", { name: "Resultados" })).toHaveAttribute("aria-current", "location");
  expect(screen.getByRole("combobox", { name: "Mes" })).toHaveValue("2020-11");

  await user.click(screen.getByRole("link", { name: "Agenda" }));
  const month = screen.getByRole("combobox", { name: "Mes" });
  expect(month).toHaveValue("2099-11");
  expect(screen.getByRole("button", { name: "Mes anterior" })).toHaveAttribute("aria-disabled", "true");
  const next = screen.getByRole("button", { name: "Mes siguiente" });
  await user.click(next);
  expect(month).toHaveValue("2099-12");
  expect(screen.getByRole("list", { name: /1 de diciembre/ })).toHaveTextContent("Club de diciembre B");
  expect(within(screen.getByRole("region", { name: "Próximos encuentros" })).queryByText("Club de prueba Norte")).not.toBeInTheDocument();
  await user.click(next);
  expect(month).toHaveValue("2100-02");
  expect(next).toHaveFocus();
  expect(next).toHaveAttribute("aria-disabled", "true");
  await user.selectOptions(month, "2099-12");
  await user.selectOptions(screen.getByRole("combobox", { name: "Equipo" }), "Masculino");
  expect(month).toHaveValue("2099-12");
  expect(screen.queryByText("Club de diciembre B")).not.toBeInTheDocument();

  await act(() => router.navigate(-1));
  expect(screen.getByRole("heading", { name: "Resultados" })).toHaveFocus();
  expect(screen.getByRole("combobox", { name: "Equipo" })).toHaveValue("Masculino");
  await act(() => router.navigate(1));
  expect(screen.getByRole("combobox", { name: "Mes" })).toHaveValue("2099-12");
});

it.each([
  { language: "ca", path: "/ca/lliga-clubs", month: "Mes", next: "Mes següent", round: "Jornada 1", rival: "Rival" },
  { language: "en", path: "/en/clubs-league", month: "Month", next: "Next month", round: "Round 1", rival: "Opp." },
] as const)("localizes the scoreboard and results navigation in $language", async ({ language, path, month, next, round, rival }) => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json(data));
  show(`${path}#league-results`, language);
  expect(await screen.findByText(round)).toBeInTheDocument();
  expect(screen.getAllByText(rival, { selector: ".fixture-score-label" })).toHaveLength(2);
  expect(screen.getByRole("combobox", { name: month })).toHaveValue("2020-11");
  expect(screen.getByRole("button", { name: next })).toHaveAttribute("aria-disabled", "true");
});

it("opens and focuses the highlighted fixture in its month and respects the selected team", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: [
    ...data.fixtures,
    { ...base, id: "4", team: "Masculino", opponent: "Club de diciembre", date: "2099-12-01" },
    { ...base, id: "5", team: "Masculino", opponent: "Club cancelado", date: "2099-11-01", status: "cancelled" },
  ] }));
  const user = userEvent.setup();
  const router = show("/liga-clubes#league-calendar");
  const next = await screen.findByRole("button", { name: /Próximo encuentro.*Club de prueba Norte/ });
  const month = screen.getByRole("combobox", { name: "Mes" });
  await user.selectOptions(month, "2099-12");
  next.focus();
  await user.keyboard("{Enter}");
  expect(month).toHaveValue("2099-11");
  expect(document.getElementById("league-fixture-1")).toHaveAttribute("open");
  expect(document.getElementById("league-fixture-1")?.querySelector("summary")).toHaveFocus();

  await user.click(screen.getByRole("button", { name: /Último resultado.*Club de prueba Sur/ }));
  expect(router.state.location.hash).toBe("#league-results");
  expect(document.getElementById("league-fixture-2")).toHaveFocus();
  expect(document.getElementById("league-fixture-2")?.closest("li")?.querySelector("details")).toBeNull();

  await user.selectOptions(screen.getByRole("combobox", { name: "Equipo" }), "Masculino");
  await user.click(screen.getByRole("button", { name: /Próximo encuentro.*Club de diciembre/ }));
  expect(screen.getByRole("combobox", { name: "Mes" })).toHaveValue("2099-12");
  expect(document.getElementById("league-fixture-4")).toHaveAttribute("open");
});

it.each([
  { host: "home", condition: "Local", expected: ["BnR0", "Rival3"] },
  { host: "away", condition: "Visitante", expected: ["Rival3", "BnR0"] },
  { host: null, condition: null, expected: ["BnR0", "Rival3"] },
] as const)("shows the same labelled final score in the row and shortcut for host $host", async ({ host, condition, expected }) => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({ ...data, fixtures: [
    { ...base, id: "final", team: "Equipo ficticio", opponent: "Club ficticio", date: "2020-11-21", host,
      won: 0, lost: 3, venue: "Pista ficticia", phase: "Fase final", pairs: ["Pareja ficticia"] },
  ] }));
  const user = userEvent.setup();
  show("/liga-clubes#league-results");
  const results = within(await screen.findByRole("region", { name: "Resultados" }));
  const fixture = results.getByText("Club ficticio").closest("li")!;
  const shortcut = screen.getByRole("button", { name: /Último resultado.*Club ficticio/ });
  expect(within(fixture).queryByText("Partidos")).not.toBeInTheDocument();
  for (const element of [fixture, shortcut]) {
    const score = element.querySelector(".fixture-score");
    expect(score?.classList.contains("fixture-score-ordered")).toBe(Boolean(host));
    expect(Array.from(score?.querySelectorAll(".fixture-score-side") ?? [], side => side.textContent)).toEqual(expected);
    expect(score?.querySelector(".fixture-score-club")).toHaveTextContent("0");
  }
  expect(fixture.querySelector(".fixture-host")?.textContent ?? null).toBe(condition);
  await user.click(shortcut);
  expect(fixture.querySelector("details")).toHaveAttribute("open");
  expect(within(fixture).getByText("Fase final")).toBeVisible();
  expect(within(fixture).getByText("Pareja ficticia")).toBeVisible();
  expect(within(fixture).queryByText("Pista ficticia")).not.toBeInTheDocument();
  expect(within(fixture).queryByRole("link", { name: "Cómo llegar" })).not.toBeInTheDocument();
});
