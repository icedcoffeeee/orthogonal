<script lang="ts">
  import { dndzone } from "svelte-dnd-action";

  let todos = $state([
    { id: 1, name: "Task 1" },
    { id: 2, name: "Task 2" },
  ]);
  let doing = $state([{ id: 3, name: "Task 3" }]);
  let donee: any[] = $state([]);
  let archi: any[] = $state([]);
</script>

{#snippet column(title: string, items: any[], set: (vals: any[]) => void)}
  <div class="bg-card/50 rounded p-2 flex flex-col gap-4">
    <div class="flex justify-between">
      <h1 class="font-bold">{title}</h1>
      <button>+</button>
    </div>
    <div
      use:dndzone={{ items }}
      onfinalize={(e) => set(e.detail.items)}
      onconsider={(e) => set(e.detail.items)}
      class="grow gap-2 flex flex-col"
    >
      {#each items as item (item.id)}
        <div class="bg-card h-fit p-2">{item.id}/{item.name}</div>
      {/each}
    </div>
  </div>
{/snippet}

<div class="overflow-x-scroll">
  <div class="rounded bg-card/30 w-full h-fit grid grid-cols-4 p-2 gap-2 min-w-4xl">
    {@render column("TODOS", todos, (items) => (todos = items))}
    {@render column("DOING", doing, (items) => (doing = items))}
    {@render column("DONE", donee, (items) => (donee = items))}
    {@render column("ARCHIVE", archi, (items) => (archi = items))}
  </div>
</div>
