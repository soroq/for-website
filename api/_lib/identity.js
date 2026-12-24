// WHO A FIREBASE TOKEN PROVES THE CALLER TO BE.
//
// The control plane keys every permission on an email address, so an email is accepted only when Google
// itself vouched for it: the account signed in with Google, and Firebase marked the address verified. A
// token from any other sign-in method names an address nobody checked.
class IdentityError extends Error {
  constructor(message) {
    super(message);
    this.name = "IdentityError";
  }
}

function googleIdentity(decoded) {
  const claims = decoded && typeof decoded === "object" ? decoded : {};
  const provider = claims.firebase && claims.firebase.sign_in_provider;
  if (provider !== "google.com") {
    throw new IdentityError("Sign in with Google to use Soroq.");
  }
  const email = typeof claims.email === "string" ? claims.email.trim().toLowerCase() : "";
  if (!email || claims.email_verified !== true) {
    throw new IdentityError("This Google account has no verified email address.");
  }
  return { email, decoded: claims };
}

module.exports = { IdentityError, googleIdentity };
