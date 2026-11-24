<script lang="ts">
  import Window from "#lib/ui/common/Window.svelte"
  import type { Location } from "#lib/ui/common/utils/SuggestionList.svelte.ts"
  interface SelectedColorPetProps {
    selectedColor: Location
  }
  const { selectedColor }: SelectedColorPetProps = $props()
</script>

<Window class="selected-color-pet">
  {#if selectedColor.kind === "pet"}
    <div class="color" style:--color={selectedColor.colorCode}>
      <img src={`images/pet-colors/${selectedColor.imageName}`} alt="" />
    </div>
    <ul>
      <li>
        <span class="title">Type</span>
        <span class="description">{selectedColor.type}</span>
      </li>
      <li>
        <span class="title">Bundle</span>
        <span class="description">{selectedColor.bundleName || "N/A"}</span>
      </li>
      <li>
        <span class="title">Price</span>
        <span class="description">{selectedColor.price || "N/A"}</span>
      </li>
      <li>
        <span class="title">How to get</span>
        <span class="description">{selectedColor.event || "N/A"}</span>
      </li>
    </ul>
  {/if}
</Window>
