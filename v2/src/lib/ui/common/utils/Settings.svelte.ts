import type { DiffAlgo } from "#lib/ui/common/utils/SuggestionList.svelte.ts"

export class Settings {
  data = $state({
    snap: true,
    darkMode: true,
    theme: "",
    selectedColor: {},
    suggestions: {
      disabledPalettes: [] as string[],
      searchMode: "euqlidianRGB" as DiffAlgo,
      maxResultsPerPalette: undefined as number | undefined,
    },
  })

  constructor() {}
}
