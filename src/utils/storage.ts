import { PersistedBuilderState } from '../types/state';

const STORAGE_KEY = 'bundle-builder-configuration';

export function loadPersistedBuilderState(): PersistedBuilderState | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as Partial<PersistedBuilderState>;
    if (
      typeof parsed.currentStep !== 'number' ||
      typeof parsed.selectedVariants !== 'object' ||
      parsed.selectedVariants === null ||
      typeof parsed.quantities !== 'object' ||
      parsed.quantities === null
    ) {
      return null;
    }

    return {
      currentStep: parsed.currentStep,
      selectedVariants: parsed.selectedVariants,
      quantities: parsed.quantities,
    };
  } catch {
    return null;
  }
}

export function savePersistedBuilderState(state: PersistedBuilderState) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearPersistedBuilderState() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}
