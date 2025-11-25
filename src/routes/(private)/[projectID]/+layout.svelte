<script lang="ts">
  import * as Sidebar from "$/ui/sidebar";
  import Appsidebar from "$/components/appsidebar.svelte";
  import Navbar from "$/components/navbar.svelte";

  const { children } = $props();
</script>

<Sidebar.Provider>
  <Appsidebar />
  <div class="flex flex-col w-full grow">
    <Navbar></Navbar>
    <main class="p-4 grow">
      {@render children()}
    </main>
    <footer class="text-xs p-2 flex justify-center">&copy; icedcoffeeee 2025</footer>
  </div>
</Sidebar.Provider>
