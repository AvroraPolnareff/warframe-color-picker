<script lang="ts">
  import type { DiffAlgo } from "#lib/ui/common/utils/SuggestionList.svelte.ts"
  import type { Settings } from "#lib/ui/common/utils/Settings.svelte.ts"

  interface CollectionsSettings {
    settings: Settings
  }

  let {settings}: CollectionsSettings = $props()
</script>
<label for="diff-algo">
  <select
    id="diff-algo"
    onchange={(e) => {
          e.preventDefault()
          settings.data.suggestions.searchMode = e.currentTarget
            .value as DiffAlgo
        }}
  >
    <option value="euqlideanRGB">Euclidean RGB</option>
    <option value="ciede2000">Ciede 2000</option>
  </select>
</label>
