<script lang="ts">
  import * as Sidebar from "$/ui/sidebar";
  import { page } from "$app/state";
  import { CircleUser } from "lucide-svelte";
</script>

<nav
  class="sticky top-0 py-2 px-4 bg-background/40 backdrop-blur-lg border-b border-border font-thin justify-between flex items-center"
>
  <div class="flex items-center gap-4">
    <Sidebar.Trigger class="w-fit h-fit md:hidden"></Sidebar.Trigger>
    <a href="/" class="uppercase">{page.data.title ?? "ORTHOGONAL"}</a>
  </div>
  <a href="/account" class="flex items-center gap-4">ILMI<CircleUser></CircleUser></a>
</nav>
