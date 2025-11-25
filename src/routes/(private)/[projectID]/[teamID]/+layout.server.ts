import { projects, tasks, teams } from "$/lib/mock";
import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoadEvent } from "./$types";

export async function load({ url, params: { projectID, teamID } }: LayoutServerLoadEvent) {
  const routes = url.pathname.replaceAll("-", " ").split("/");

  const project = projects.find((p) => p.id.toString() === projectID);
  if (!project) redirect(302, "/projects");

  const team = teams
    .filter((t) => t.projectID === project.id)
    .find((t) => t.id.toString() === teamID);
  if (!team && url.pathname !== `/${projectID}/0/board`) redirect(302, `/${projectID}/0/board`);

  const task = tasks.filter((t) => (team?.id ? t.teamID === team.id : true));
  if (!team) return { title: `${project.title}: ${routes[routes.length - 1]}`, task };

  return { title: `${project.title} - ${team.title}: ${routes[routes.length - 1]}`, task };
}
