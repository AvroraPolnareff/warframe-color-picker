<script lang="ts">
  import ColorCell from "../common/ColorCell.svelte"
  import Divider from "../common/Divider.svelte"
  import type { Color } from "../common/utils/Color.svelte"
  import type { ColorSelection } from "../common/utils/Selection.svelte"
  import Window from "../common/Window.svelte"

  interface TargetSchemeProps {
    colorSelection: ColorSelection
    onColorChange: (color: Color) => void
  }

  let { colorSelection, onColorChange }: TargetSchemeProps = $props()
  const selected = $derived(colorSelection.selectedIndex.color)
  const palette = $derived(colorSelection.palette)

  const onCellClick = (index: number, secondary: boolean) => {
    if (selected.index !== index || selected.secondary !== secondary) {
      colorSelection.selectedIndex = {
        ...colorSelection.selectedIndex,
        color: { index, secondary },
      }
      const paletteColor = palette.paletteColors[index]
      onColorChange(
        secondary ? paletteColor.secondaryColor! : paletteColor.color,
      )
    }
  }
</script>

<Window class="target-scheme">
  <!-- <h2>{palette}</h2> -->
  <Divider />
  {#each palette.paletteColors as paletteColor, index (paletteColor.name)}
    <div class="color-entry">
      <ColorCell
        label={`${paletteColor.name}`}
        color={paletteColor.color}
        selected={selected.index === index && !selected.secondary}
        onClick={(e) => {
          e.preventDefault()
          onCellClick(index, false)
        }}
      />
      {#if paletteColor.secondaryColor}
        <ColorCell
          label={`${paletteColor.name} 2`}
          color={paletteColor.secondaryColor}
          selected={selected.index === index && selected.secondary}
          onClick={(e) => {
            e.preventDefault()
            onCellClick(index, true)
          }}
        />
      {/if}
      <span>{paletteColor.name}{paletteColor.secondaryColor && ` 1, 2`}</span>
    </div>
  {/each}
</Window>
