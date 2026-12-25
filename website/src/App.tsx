import { Suspense } from "react";
import { DocsHome, LandingPage, NotFound, OperatorConsolePage, resolveRoute } from "@/routes";
import { useCanonicalHead } from "@/shared/head";

const surfaces = {
  console: OperatorConsolePage,
  "docs-home": DocsHome,
  home: LandingPage,
  "not-found": NotFound,
};

function App() {
  const route = resolveRoute(window.location.pathname, window.location.hostname);
  useCanonicalHead(route);

  const Surface = surfaces[route.kind];
  return (
    <Suspense fallback={null}>
      <Surface />
    </Suspense>
  );
}

export default App;
