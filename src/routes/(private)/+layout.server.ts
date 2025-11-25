import type { LayoutServerLoadEvent } from "./$types";

export async function load({ url }: LayoutServerLoadEvent) {
  const routes = url.pathname.replaceAll("-", " ").split("/");
  return { title: routes[routes.length - 1] };
}
