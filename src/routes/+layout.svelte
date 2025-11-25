<script lang="ts">
  import "$/routes/layout.css";
  import favicon from "$lib/assets/favicon.svg";

  import Navbar from "$/components/navbar.svelte";
  import { page } from "$app/state";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

{#if page.data.nav}
  <Navbar></Navbar>
{/if}
{@render children()}
