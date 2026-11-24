<script lang="ts">
  import type {
    PaletteColor,
    PaletteColorPosition,
  } from "#lib/types/palettes.ts"
  import WarframePalette from "../common/WarframePalette.svelte"
  import Window from "../common/Window.svelte"

  interface SelectedColorProps {
    paletteName: string
    selectedColor: PaletteColorPosition
    onColorSelect?: (selectedColor: PaletteColor | undefined) => void
  }

  let hoverPosition: PaletteColorPosition | undefined = $state()

  let {
    paletteName,
    selectedColor = $bindable(),
    onColorSelect,
  }: SelectedColorProps = $props()
</script>

<Window class="selected-color">
  <div class="palette-name">
    {hoverPosition
      ? `X: ${hoverPosition.x}, Y: ${hoverPosition.y}`
      : paletteName}
  </div>
  <WarframePalette
    {paletteName}
    bind:selectedColor
    size="35px"
    onColorHover={(position) => (hoverPosition = position)}
    {onColorSelect}
  />
</Window>
