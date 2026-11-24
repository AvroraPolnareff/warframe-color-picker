<script lang="ts">
  import ColorCell from "../common/ColorCell.svelte"
  import {
    isLocationEqual,
    locationKey,
    type SuggestionEntry,
  } from "../common/utils/SuggestionList.svelte"
  import Window from "../common/Window.svelte"
  import ScrollableList from "../common/ScrollableList.svelte"

  interface SuggestionsProps {
    suggestions: SuggestionEntry[]
    selectedSuggestion?: SuggestionEntry
  }

  let { suggestions, selectedSuggestion = $bindable() }: SuggestionsProps =
    $props()
</script>

<Window class="suggestions">
  <ScrollableList>
    {#snippet contents(attachContents)}
      <ul role="listbox" {@attach attachContents}>
        {#each suggestions as suggestion (locationKey(suggestion.location))}
          {const selected = $derived(
            selectedSuggestion &&
              isLocationEqual(selectedSuggestion.location, suggestion.location),
          )}
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li
            role="option"
            aria-selected={selected}
            onclick={() => (selectedSuggestion = suggestion)}
          >
            <ColorCell color={suggestion.color} {selected} />
            <span class="name">{suggestion.location.name}</span>
            <span class="score">{(suggestion.score * 10).toFixed(2)}</span>
          </li>
        {/each}
      </ul>
    {/snippet}
  </ScrollableList>
</Window>
