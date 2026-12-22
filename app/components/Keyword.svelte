<script>
    import { openKeyword } from '../modal.svelte.js';

    let { name, children } = $props();
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<span class="keyword" data-key={name} onclick={() => openKeyword(name)}>{@render children()}</span>
