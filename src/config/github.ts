export const githubConfig = {
  username: process.env.NEXT_PUBLIC_GITHUB_USERNAME || process.env.GITHUB_USERNAME || "Pozhilan2006",
  // Secure token read server-side only
  token: process.env.GITHUB_TOKEN || "",
  // Pinned repositories fallback if GraphQL/Token is not present
  fallbackPinned: [
    "vetrix-nlp-web3",
    "echoscribe",
    "worldofbooks-explorer"
  ]
};
