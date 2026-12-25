import { Suspense } from "react";
import { DocsHome, LandingPage, OperatorConsolePage, resolveRoute } from "@/routes";
import { useCanonicalHead } from "@/shared/head";

const surfaces = {
  console: OperatorConsolePage,
  "docs-home": DocsHome,
  home: LandingPage,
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
