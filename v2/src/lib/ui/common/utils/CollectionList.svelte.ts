import { Palette, type PaletteJSON } from "./Palette.svelte"

export interface CollectionJSON {
  id: string
  name: string
  palettes: PaletteJSON[]
}

export interface CollectionListJSON {
  collections: CollectionJSON[]
}

export class Collection {
  name = $state("")
  palettes: Palette[] = $state([])
  id: string = crypto.randomUUID()

  constructor(opts: { name: string; initPalette?: boolean }) {
    this.name = opts.name
    if (opts.initPalette) {
      this.palettes.push(
        new Palette({ name: "New Palette", palette: "warframe" }),
      )
    }
  }

  toJSON(): CollectionJSON {
    return {
      id: this.id,
      name: this.name,
      palettes: this.palettes.map((palette) => palette.toJSON()),
    }
  }

  static fromJSON(
    json: CollectionJSON,
    collection = new Collection({ name: json.name }),
  ): Collection {
    collection.id = json.id
    collection.name = json.name
    collection.palettes = json.palettes.map((palette) =>
      Palette.fromJSON(palette),
    )
    return collection
  }

  insertPalette = (opts: {
    index?: number
    name?: string
    kind: "warframe" | "pet"
  }) => {
    const {
      index = this.palettes.length - 1,
      name = "collection",
      kind = "warframe",
    } = opts
    this.palettes.splice(index, 0, new Palette({ name, palette: kind }))
  }

  deletePalette = (opts: { index: number }) => {
    this.palettes.splice(opts.index, 1)
  }
}

export class CollectionList {
  collections: Collection[] = $state([])

  constructor(opts?: { initCollection?: boolean }) {
    const { initCollection } = opts ?? {}
    if (initCollection) {
      this.collections.push(
        new Collection({ name: "Default", initPalette: true }),
      )
    }
  }

  toJSON(): CollectionListJSON {
    return {
      collections: this.collections.map((collection) => collection.toJSON()),
    }
  }

  static fromJSON(
    json: CollectionListJSON,
    collectionList = new CollectionList(),
  ): CollectionList {
    collectionList.collections = json.collections.map((collection) =>
      Collection.fromJSON(collection),
    )
    return collectionList
  }

  insertCollection = (opts: { index?: number; name?: string }) => {
    const { index = this.collections.length - 1, name = "collection" } = opts
    this.collections.splice(
      index,
      0,
      new Collection({ name, initPalette: true }),
    )
  }

  deleteCollection = (opts: { index: number }) => {
    this.collections.splice(opts.index, 1)
  }
}
