// The Firebase browser SDK, loaded from Google's CDN by the console and by the CLI login page. Each file is
// pinned to its exact bytes: the browser refuses one that does not match. A new version needs new hashes:
//   curl -s <url> | openssl dgst -sha384 -binary | openssl base64 -A
export const FIREBASE_SCRIPTS = [
  {
    src: "https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js",
    integrity: "sha384-zNWIRwt1fz9DMg14Mr01oYdPzrThMnmhSPX2ks9CF8l4VT1kImh7ifGPPoGorI2d",
  },
  {
    src: "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth-compat.js",
    integrity: "sha384-0XZ5KNFIdql5AX5c/lralakclJ21oLuWvtJHP7641njokCRuIcWkNEhPFSnEVXvS",
  },
] as const;
