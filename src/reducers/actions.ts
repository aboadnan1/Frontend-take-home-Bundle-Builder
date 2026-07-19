import { QuantityKey } from '../types/state';

export const BuilderActionType = {
  SET_CURRENT_STEP: 'SET_CURRENT_STEP',
  SELECT_VARIANT: 'SELECT_VARIANT',
  INCREMENT_QUANTITY: 'INCREMENT_QUANTITY',
  DECREMENT_QUANTITY: 'DECREMENT_QUANTITY',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  LOAD_SAVED_CONFIGURATION: 'LOAD_SAVED_CONFIGURATION',
  RESET_CONFIGURATION: 'RESET_CONFIGURATION',
} as const;

export type BuilderActionType = typeof BuilderActionType[keyof typeof BuilderActionType];

export interface SetCurrentStepAction {
  type: typeof BuilderActionType.SET_CURRENT_STEP;
  payload: number;
}

export interface SelectVariantAction {
  type: typeof BuilderActionType.SELECT_VARIANT;
  payload: { productId: string; variantId: string };
}

export interface IncrementQuantityAction {
  type: typeof BuilderActionType.INCREMENT_QUANTITY;
  payload: { key: QuantityKey };
}

export interface DecrementQuantityAction {
  type: typeof BuilderActionType.DECREMENT_QUANTITY;
  payload: { key: QuantityKey };
}

export interface UpdateQuantityAction {
  type: typeof BuilderActionType.UPDATE_QUANTITY;
  payload: { key: QuantityKey; quantity: number };
}

export interface LoadSavedConfigurationAction {
  type: typeof BuilderActionType.LOAD_SAVED_CONFIGURATION;
  payload: {
    currentStep: number;
    selectedVariants: Record<string, string>;
    quantities: Record<QuantityKey, number>;
  };
}

export interface ResetConfigurationAction {
  type: typeof BuilderActionType.RESET_CONFIGURATION;
}

export type BuilderAction =
  | SetCurrentStepAction
  | SelectVariantAction
  | IncrementQuantityAction
  | DecrementQuantityAction
  | UpdateQuantityAction
  | LoadSavedConfigurationAction
  | ResetConfigurationAction;

export const builderActions = {
  setCurrentStep: (step: number): SetCurrentStepAction => ({
    type: BuilderActionType.SET_CURRENT_STEP,
    payload: step,
  }),
  selectVariant: (productId: string, variantId: string): SelectVariantAction => ({
    type: BuilderActionType.SELECT_VARIANT,
    payload: { productId, variantId },
  }),
  incrementQuantity: (key: QuantityKey): IncrementQuantityAction => ({
    type: BuilderActionType.INCREMENT_QUANTITY,
    payload: { key },
  }),
  decrementQuantity: (key: QuantityKey): DecrementQuantityAction => ({
    type: BuilderActionType.DECREMENT_QUANTITY,
    payload: { key },
  }),
  updateQuantity: (key: QuantityKey, quantity: number): UpdateQuantityAction => ({
    type: BuilderActionType.UPDATE_QUANTITY,
    payload: { key, quantity },
  }),
  loadSavedConfiguration: (payload: LoadSavedConfigurationAction['payload']): LoadSavedConfigurationAction => ({
    type: BuilderActionType.LOAD_SAVED_CONFIGURATION,
    payload,
  }),
  resetConfiguration: (): ResetConfigurationAction => ({
    type: BuilderActionType.RESET_CONFIGURATION,
  }),
};
