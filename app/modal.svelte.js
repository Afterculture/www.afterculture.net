import { glossary } from './glossary.js';

export const modal = $state({ key: null });

export function openKeyword(key) {
    if (glossary[key]) modal.key = key;
}

export function closeModal() {
    modal.key = null;
}
