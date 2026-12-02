// API route: a GET to /api/about returns just the "about" part of profile.json.
// Same idea as hello.js, but the JSON comes from our profile data.
// Source: https://nextjs.org/docs/pages/building-your-application/routing/api-routes
import profileData from "@/data/profile.json";

export default function handler(req, res) {
  res.status(200).json(profileData.about);
}