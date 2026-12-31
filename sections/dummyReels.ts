const CODES = [
  "DcBD62vJJZo",
  "DcTFFPzpQXP",
  "DY4gbdJSkqr",
  "DhaV6KCkpaw",
  "DgSY5cWlf5S",
];

export const DUMMY_REELS = CODES.map((code) => ({
  id: code,
  username: "innovante_interior_design",
  thumbnail_url: `/api/reels/thumb?code=${code}`,
  permalink: `https://www.instagram.com/reel/${code}/`,
  embed_url: `https://www.instagram.com/reel/${code}/embed/`,
  timestamp: "2026-01-01T00:00:00+05:30",
}));
