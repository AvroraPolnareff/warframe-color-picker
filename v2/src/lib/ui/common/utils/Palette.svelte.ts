import { Color, type ColorJSON } from "./Color.svelte"

export interface PaletteColorJSON {
  name: string
  mode: "warframe" | "pet"
  color: ColorJSON
  secondaryColor?: ColorJSON
}

export interface PaletteJSON {
  id: string
  name: string
  paletteKind: "warframe" | "pet"
  paletteColors: PaletteColorJSON[]
}

export interface PaletteColor {
  name: string
  mode: "warframe" | "pet"
  color: Color
  secondaryColor?: Color
}

export class Palette {
  id: string = crypto.randomUUID()
  name = $state("")
  paletteColors: PaletteColor[] = $state([])
  paletteKind: "warframe" | "pet" = $state("warframe")
  constructor(opts: { name: string; palette: "warframe" | "pet" }) {
    this.name = opts.name
    this.paletteKind = opts.palette
    switch (opts.palette) {
      case "warframe":
        this.paletteColors = createWarframePalette()
        break
      case "pet":
        this.paletteColors = createPetPalette()
        break
    }
  }

  toJSON(): PaletteJSON {
    return {
      id: this.id,
      name: this.name,
      paletteKind: this.paletteKind,
      paletteColors: this.paletteColors.map((paletteColor) => ({
        name: paletteColor.name,
        mode: paletteColor.mode,
        color: paletteColor.color.toJSON(),
        ...(paletteColor.secondaryColor && {
          secondaryColor: paletteColor.secondaryColor.toJSON(),
        }),
      })),
    }
  }

  static fromJSON(
    json: PaletteJSON,
    palette = new Palette({ name: json.name, palette: json.paletteKind }),
  ): Palette {
    palette.id = json.id
    palette.name = json.name
    palette.paletteKind = json.paletteKind
    palette.paletteColors = json.paletteColors.map((paletteColor) => ({
      name: paletteColor.name,
      mode: paletteColor.mode,
      color: Color.fromJSON(paletteColor.color),
      ...(paletteColor.secondaryColor && {
        secondaryColor: Color.fromJSON(paletteColor.secondaryColor),
      }),
    }))
    return palette
  }
}

const createWarframePalette = (): PaletteColor[] => [
  {
    name: "Primary",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
  {
    name: "Secondary",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
  {
    name: "Tertiary",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
  {
    name: "Accents",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
  {
    name: "Emmissive",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    secondaryColor: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
  {
    name: "Energy",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    secondaryColor: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
]

const createPetPalette = (): PaletteColor[] => [
  {
    name: "Primary",
    color: new Color({
      kind: "pet",
      name: "Ancient Green",
    }),
    mode: "pet",
  },
  {
    name: "Secondary",
    color: new Color({
      kind: "pet",
      name: "Ancient Green",
    }),
    mode: "pet",
  },
  {
    name: "Tertiary",
    color: new Color({
      kind: "pet",
      name: "Ancient Green",
    }),
    mode: "pet",
  },
  {
    name: "Accents",
    color: new Color({
      kind: "pet",
      name: "Ancient Green",
    }),
    mode: "pet",
  },
  {
    name: "Emmissive",
    color: new Color({
      kind: "pet",
      name: "Ancient Green",
    }),
    mode: "pet",
  },
  {
    name: "Energy",
    color: new Color({
      kind: "warframe",
      palette: "Classic",
      position: { x: 0, y: 0 },
    }),
    mode: "warframe",
  },
]
