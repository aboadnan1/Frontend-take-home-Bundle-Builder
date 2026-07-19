import { BuilderState } from '../types/state';
import { BuilderAction, BuilderActionType } from './actions';
import { buildSelectedVariants, buildQuantities, clampQuantity } from '../utils/builder';

export function builderReducer(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case BuilderActionType.SET_CURRENT_STEP:
      return {
        ...state,
        currentStep: action.payload,
      };

    case BuilderActionType.SELECT_VARIANT:
      return {
        ...state,
        selectedVariants: {
          ...state.selectedVariants,
          [action.payload.productId]: action.payload.variantId,
        },
      };

    case BuilderActionType.INCREMENT_QUANTITY: {
      const key = action.payload.key;
      const currentQuantity = state.quantities[key] ?? 0;
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [key]: clampQuantity(currentQuantity + 1),
        },
      };
    }

    case BuilderActionType.DECREMENT_QUANTITY: {
      const key = action.payload.key;
      const currentQuantity = state.quantities[key] ?? 0;
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [key]: clampQuantity(currentQuantity - 1),
        },
      };
    }

    case BuilderActionType.UPDATE_QUANTITY: {
      const quantity = clampQuantity(action.payload.quantity);
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.payload.key]: quantity,
        },
      };
    }

    case BuilderActionType.LOAD_SAVED_CONFIGURATION:
      return {
        ...state,
        currentStep: action.payload.currentStep,
        selectedVariants: {
          ...state.selectedVariants,
          ...action.payload.selectedVariants,
        },
        quantities: {
          ...state.quantities,
          ...action.payload.quantities,
        },
      };

    case BuilderActionType.RESET_CONFIGURATION:
      return {
        ...state,
        currentStep: 1,
        selectedVariants: buildSelectedVariants(state.products),
        quantities: buildQuantities(state.products),
      };

    default:
      return state;
  }
}
