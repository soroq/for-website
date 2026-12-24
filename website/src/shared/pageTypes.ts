// Shared path helper.

export function isOperatorRoute(pathname: string) {
  return pathname === "/operator" || pathname.endsWith("/operator.html");
}
