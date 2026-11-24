import { debounce } from "lodash-es"
import { onMount } from "svelte"

export function persistLocalStorage<Data>(
  key: string,
  options: {
    snapshot: () => Data
    restore: (value: Data) => void
    wait?: number
  },
) {
  let loaded = $state(false)
  const save = debounce((json: string) => {
    localStorage.setItem(key, json)
  }, options.wait ?? 500)

  onMount(() => {
    const stored = localStorage.getItem(key)
    if (stored !== null) {
      options.restore(JSON.parse(stored) as Data)
    }
    loaded = true
    return () => save.flush()
  })

  $effect(() => {
    if (!loaded) return
    const json = JSON.stringify(options.snapshot())
    if (json !== undefined) localStorage.setItem(key, json)
  })
}
