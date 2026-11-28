import type { CollectionList } from "./CollectionList.svelte"

export class ColorSelection {
  private selectedIdx = $state({
    collection: 0,
    palette: 0,
    color: { index: 0, secondary: false },
  })

  constructor(private collectionList: CollectionList) {}

  get color() {
    return this.selectedIdx.color.secondary
      ? this.paletteColor.secondaryColor!
      : this.paletteColor.color
  }
  get paletteColor() {
    return this.palette.paletteColors[this.selectedIdx.color.index]
  }

  get palette() {
    return this.collection.palettes[this.selectedIdx.palette]
  }

  get collection() {
    return this.collectionList.collections[this.selectedIdx.collection]
  }

  get selectedIndex() {
    return {
      collection: Math.min(
        this.selectedIdx.collection,
        this.collectionList.collections.length - 1,
      ),
      palette: Math.min(
        this.selectedIdx.palette,
        this.collection.palettes.length - 1,
      ),
      color: {
        index: Math.min(
          this.selectedIdx.color.index,
          this.palette.paletteColors.length - 1,
        ),
        secondary: this.paletteColor.secondaryColor
          ? this.selectedIdx.color.secondary
          : false,
      },
    }
  }

  set selectedIndex(v: ColorSelection["selectedIdx"]) {
    if (
      v.collection >= 0 &&
      v.collection < this.collectionList.collections.length
    ) {
      this.selectedIdx.collection = v.collection
    }
    if (v.palette >= 0 && v.palette < this.collection.palettes.length) {
      this.selectedIdx.palette = v.palette
    }

    if (
      v.color.index >= 0 &&
      v.color.index < this.palette.paletteColors.length
    ) {
      this.selectedIdx.color = {
        index: v.color.index,
        secondary: Boolean(
          this.palette.paletteColors[v.color.index].secondaryColor &&
          v.color.secondary,
        ),
      }
    }
  }
}
