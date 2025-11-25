import { redirect } from "@sveltejs/kit";
import type { PageServerLoadEvent } from "./$types";
import { projects } from "$/lib/mock";

export async function load({ params: { projectID } }: PageServerLoadEvent) {
  if (!projects.find((p) => p.id.toString() === projectID)) redirect(302, "/projects");
  redirect(302, `/${projectID}/0/board`);
}
