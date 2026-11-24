<script lang="ts">
  import type { PaletteColorMode } from "#lib/types/palettes.ts"
  import ScrollableList from "../common/ScrollableList.svelte"
  import {
    Collection,
    CollectionList,
  } from "../common/utils/CollectionList.svelte"
  import { Color } from "../common/utils/Color.svelte"
  import { Palette } from "../common/utils/Palette.svelte"
  import { ColorSelection } from "../common/utils/Selection.svelte"
  import Window from "../common/Window.svelte"

  interface CollectionsProps {
    collectionList: CollectionList
    colorSelection: ColorSelection
    // onPaletteSelected: (palette: Palette) => void
  }
  let { collectionList, colorSelection }: CollectionsProps =
    $props()
  const paletteKindToShort: Record<PaletteColorMode, string> = {
    pet: "P",
    warframe: "W",
  }
</script>

{#snippet paletteItem(
  palette: Palette,
  collection: Collection,
  paletteIndex: number,
  collectionIndex: number,
)}
  {const selected = $derived(
    paletteIndex === colorSelection.selectedIndex.palette &&
      collectionIndex === colorSelection.selectedIndex.collection,
  )}
  <div
    role="option"
    onclick={() => {
      colorSelection.selectedIndex = {
        palette: paletteIndex,
        collection: collectionIndex,
        color: colorSelection.selectedIndex.color,
      }
    }}
    tabindex="0"
    class="palette"
    aria-selected={selected}
    onkeydown={() => {}}
    onkeyup={() => {}}
  >
    <div class="kind">
      <span>{paletteKindToShort[palette.paletteKind]}</span>
    </div>
    {#each palette.paletteColors as paletteColor, index (index)}
      {#snippet colorCell(color: Color)}
        <div class="color" style:--color={color.format("hsl")}></div>
      {/snippet}
      {@render colorCell(paletteColor.color)}
      {#if paletteColor.secondaryColor}
        {@render colorCell(paletteColor.secondaryColor)}
      {/if}
    {/each}
    <button
      class="btn lil round delete"
      onclick={() => {
        if (collection.palettes.length === 1) {
          return collectionList.deleteCollection({ index: collectionIndex })
        }
        collection.deletePalette({ index: paletteIndex })
      }}
    >
      X
    </button>
  </div>
{/snippet}
{#snippet collectionItem(collection: Collection, collectionIndex: number)}
  <li class="collection">
    <div class="header">
      <h2 class="name">{collection.name}</h2>
      <button
        class="btn lil round delete"
        onclick={() =>
          collectionList.deleteCollection({ index: collectionIndex })}
      >
        X
      </button>
    </div>
    <ul class="palettes">
      {#each collection.palettes as palette, paletteIndex (palette.id)}
        {@render paletteItem(
          palette,
          collection,
          paletteIndex,
          collectionIndex,
        )}
      {/each}
      <li class="add">
        <button onclick={() => collection.insertPalette({ kind: "warframe" })}
          >+ warframe</button
        >
        <button onclick={() => collection.insertPalette({ kind: "pet" })}
          >+ pet</button
        >
      </li>
    </ul>
  </li>
{/snippet}
<Window class="collections">
  <button
    class="btn lil round add"
    onclick={() => collectionList.insertCollection({})}>+ add collection</button
  >
  <ScrollableList>
    {#snippet contents(attachment)}
      <ul role="listbox" {@attach attachment}>
        {#each collectionList.collections as collection, index (collection.id)}
          {@render collectionItem(collection, index)}
        {/each}
      </ul>
    {/snippet}
  </ScrollableList>
</Window>
