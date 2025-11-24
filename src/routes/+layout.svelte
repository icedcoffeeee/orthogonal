<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";

  import * as Sidebar from "$/ui/sidebar";
  import Appsidebar from "$/components/appsidebar.svelte";
  import { page } from "$app/state";
  import { CircleUser } from "lucide-svelte";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Sidebar.Provider>
  <Appsidebar />
  <div class="flex flex-col w-full grow">
    <nav
      class="sticky top-0 py-2 px-4 bg-background/40 backdrop-blur-lg border-b border-border font-thin justify-between flex items-center"
    >
      <div class="flex items-center gap-4">
        <Sidebar.Trigger class="w-fit h-fit md:hidden"></Sidebar.Trigger>
        <a href="/">{page.data.title ?? "ORTHOGONAL"}</a>
      </div>
      <a href="/account" class="flex items-center gap-4">ILMI<CircleUser></CircleUser></a>
    </nav>
    <main class="p-4 grow">
      {@render children()}
    </main>
    <footer class="text-xs p-2 flex justify-center">&copy; icedcoffeeee 2025</footer>
  </div>
</Sidebar.Provider>
