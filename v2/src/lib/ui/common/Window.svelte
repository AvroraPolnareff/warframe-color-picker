<script lang="ts">
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"

  interface WindowProps {
    class?: ClassValue
    width?: string
    height?: string
    children?: Snippet
    toolbar?: Snippet
  }
  let {
    class: className,
    width,
    height,
    children,
    toolbar,
  }: WindowProps = $props()
</script>

<section
  class={["window", className]}
  style:--window-width={width}
  style:--window-height={height}
>
  <div class="header"></div>
  <div class="toolbar">{@render toolbar?.()}</div>
  <div class="content">{@render children?.()}</div>
</section>
