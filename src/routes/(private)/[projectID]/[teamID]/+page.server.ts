import { redirect } from "@sveltejs/kit";
import type { PageServerLoadEvent } from "./$types";

export async function load({ params: { projectID, teamID } }: PageServerLoadEvent) {
  redirect(302, `/${projectID}/${teamID}/board`);
}
