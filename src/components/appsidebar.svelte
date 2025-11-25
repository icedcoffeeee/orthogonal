<script lang="ts">
  import * as Sidebar from "$/ui/sidebar";
  import { page } from "$app/state";
  import {
    Calendar,
    CheckCheck,
    ChevronLeft,
    Ellipsis,
    LayoutDashboard,
    Plus,
  } from "lucide-svelte";

  const teams = [
    { id: 0, name: "All" },
    { id: 1, name: "Team 1" },
    { id: 2, name: "Team 2" },
  ];
  const menus = [
    { name: "Board", link: "board", icon: LayoutDashboard },
    { name: "Calendar", link: "calendar", icon: Calendar },
    { name: "Tasks", link: "tasks", icon: CheckCheck },
  ];
</script>

<Sidebar.Root>
  <Sidebar.Header>
    <Sidebar.Group>
      <Sidebar.GroupContent>
        <a href="/projects" class="text-sidebar-foreground/70 uppercase flex gap-2 items-center">
          <ChevronLeft></ChevronLeft>
          My Projects
        </a>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  </Sidebar.Header>
  <Sidebar.Content>
    {#each teams as team}
      <Sidebar.Group>
        <Sidebar.GroupLabel>{team.name}</Sidebar.GroupLabel>
        {#if team.id > 0}
          <Sidebar.GroupAction class="text-sidebar-foreground/30">
            <Ellipsis></Ellipsis>
          </Sidebar.GroupAction>
        {/if}
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each menus as item}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>
                  {#snippet child({ props })}
                    <a href="/{page.data.projectID}/{team.id}/{item.link}" {...props}>
                      <item.icon></item.icon>
                      <span>{item.name}</span>
                    </a>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    {/each}
    <Sidebar.Group></Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Footer>
    <a
      href="/{page.data.projectID}/new-team"
      class="w-full h-8 flex justify-center items-center rounded-md border border-sidebar-foreground/70 text-sidebar-foreground/70 border-dashed"
    >
      <Plus></Plus>
    </a>
  </Sidebar.Footer>
</Sidebar.Root>
