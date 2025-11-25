import type { LayoutServerLoadEvent } from "./$types";

export async function load({ url }: LayoutServerLoadEvent) {
  const title = Object.entries(titles).find(([k, _]) => k === url.pathname)?.[1];
  return { title, projectID: 1, nav: true };
}

const titles = {
  "/about": "About",
  "/signin": "Sign In",
  "/signup": "Sign Up",
  "/terms": "Terms of Service",
  "/privacy": "Privacy Policy",
};
