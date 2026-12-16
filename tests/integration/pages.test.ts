import { describe, expect, it } from "vitest";
import { BASE_URL } from "../server";

describe("GET /", () => {
  it("returns 200 and says the site is under construction", async () => {
    const response = await fetch(`${BASE_URL}/`);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("em construção");
  });
});

describe("GET a page that does not exist", () => {
  it("returns 404", async () => {
    const response = await fetch(`${BASE_URL}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
