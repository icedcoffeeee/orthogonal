<script lang="ts">
  import * as Sidebar from "$/ui/sidebar";
  import { Calendar, CheckCheck, LayoutDashboard, Plus } from "lucide-svelte";

  const teams = [
    { name: "All", id: "all" },
    { name: "Team 1", id: "1" },
    { name: "Team 2", id: "2" },
  ];
  const menus = [
    { name: "Board", link: "tasks", icon: LayoutDashboard },
    { name: "Calendar", link: "calendar", icon: Calendar },
    { name: "Tasks", link: "notes", icon: CheckCheck },
  ];
</script>

<Sidebar.Root>
  <Sidebar.Content>
    {#each teams as project}
      <Sidebar.Group>
        <Sidebar.GroupLabel>{project.name}</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each menus as item}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>
                  {#snippet child({ props })}
                    <a href="/team/{project.id}/{item.link}" {...props}>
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
      href="/new-team"
      class="w-full h-8 flex justify-center items-center rounded-md border border-sidebar-foreground/70 text-sidebar-foreground/70 border-dashed"
    >
      <Plus></Plus>
    </a>
  </Sidebar.Footer>
</Sidebar.Root>
