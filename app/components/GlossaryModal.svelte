<script>
    import { glossary } from '../glossary.js';
    import { modal, closeModal } from '../modal.svelte.js';

    let entry = $state(null);
    let open = $derived(modal.key !== null);

    // Keep the last entry rendered while the modal fades out.
    $effect(() => {
        if (modal.key) entry = glossary[modal.key];
    });
</script>

<svelte:document onkeydown={(e) => { if (e.key === 'Escape') closeModal(); }} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div id="keyword-modal" onclick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    class="modal-backdrop fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 {open ? '' : 'opacity-0 pointer-events-none'}">
    <div id="modal-content" class="modal-content bg-[#1a1a1a] border border-red-500/50 rounded-lg shadow-2xl p-6 md:p-8 max-w-2xl w-full transform {open ? '' : 'scale-95 opacity-0'}">
        <h3 id="modal-title" class="text-2xl font-bold font-serif mb-4 text-red-400">{entry?.title ?? ''}</h3>
        <p id="modal-text" class="text-gray-300">{entry?.text ?? ''}</p>
        <button id="modal-close" aria-label="Close" onclick={closeModal} class="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
    </div>
</div>
