/** Reproducible browser-safe fixtures for a static Vite-style deployment. */
export type BoltConfig = {
  publicConfig: boolean;
  spaRewrite: boolean;
  apiRoute: boolean;
};

export const brokenBoltConfig: BoltConfig = { publicConfig: false, spaRewrite: false, apiRoute: false };
export const repairedBoltConfig: BoltConfig = { publicConfig: true, spaRewrite: true, apiRoute: true };

const appHtml = '<!doctype html><html><body><div id="root"></div></body></html>';
const publicApi = "https://api.example.test";

export function resolvePublicApi(value: string | undefined) {
  if (!value) throw new Error("Missing VITE_PUBLIC_API_URL");
  return new URL(value).origin;
}

type FixtureResponse = { status: number; contentType: string; body: string };

export function servePage(path: string, rewrite: boolean): FixtureResponse {
  const knownPage = path === "/" || path === "/index.html" || (rewrite && path === "/dashboard");
  return knownPage
    ? { status: 200, contentType: "text/html", body: appHtml }
    : { status: 404, contentType: "text/plain", body: "Not Found" };
}

export function serveApi(path: string): FixtureResponse {
  if (path === "/api/projects") {
    return { status: 200, contentType: "application/json", body: JSON.stringify({ projects: [{ id: "demo-1" }] }) };
  }
  // A misrouted request can receive the HTML shell with a successful status.
  return { status: 200, contentType: "text/html", body: appHtml };
}

function errorText(error: unknown) {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}

export type BoltCheck = {
  id: keyof BoltConfig;
  title: string;
  expected: string;
  trace: string;
  passed: boolean;
  fix: string;
};

export function runBoltChecks(config: BoltConfig): BoltCheck[] {
  let configPassed = false;
  let configTrace: string;
  try {
    const value = resolvePublicApi(config.publicConfig ? publicApi : undefined);
    configPassed = value === publicApi;
    configTrace = `VITE_PUBLIC_API_URL → ${value}\nApp configuration loaded`;
  } catch (error) {
    configTrace = errorText(error);
  }

  const page = servePage("/dashboard", config.spaRewrite);
  const routePassed = page.status === 200 && page.body.includes('id="root"');
  const routeTrace = `GET /dashboard\nHTTP ${page.status} · ${page.contentType}\n${routePassed ? "Application shell returned" : page.body}`;

  const apiPath = config.apiRoute ? "/api/projects" : "/projects";
  const response = serveApi(apiPath);
  let apiPassed = false;
  let apiOutcome: string;
  try {
    const data = JSON.parse(response.body) as { projects?: { id: string }[] };
    apiPassed = response.status === 200 && response.contentType === "application/json" && data.projects?.[0]?.id === "demo-1";
    apiOutcome = apiPassed ? "Parsed 1 fictional project" : "Unexpected response shape";
  } catch (error) {
    apiOutcome = errorText(error);
  }

  return [
    { id: "publicConfig", title: "Blank page after deployment", expected: "Public API origin present at startup", trace: configTrace, passed: configPassed, fix: "Set the public VITE_ variable for the deployment and rebuild." },
    { id: "spaRewrite", title: "Refreshing /dashboard returns 404", expected: "HTTP 200 with the SPA shell", trace: routeTrace, passed: routePassed, fix: "Serve index.html on valid client-side routes; preserve API and asset paths." },
    { id: "apiRoute", title: "API returns HTML instead of JSON", expected: "HTTP 200 application/json with one project", trace: `GET ${apiPath}\nHTTP ${response.status} · ${response.contentType}\n${apiOutcome}`, passed: apiPassed, fix: "Correct the API endpoint and inspect the response Content-Type." },
  ];
}
