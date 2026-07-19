import { createContext, useContext, useReducer, ReactNode } from 'react';
import productsJson from '../data/products.json';
import { Product, BuilderState } from '../types';
import { BuilderAction } from '../reducers/actions';
import { builderReducer } from '../reducers/builderReducer';
import { buildSelectedVariants, buildQuantities } from '../utils/builder';
import { loadPersistedBuilderState } from '../utils/storage';

const BuilderStateContext = createContext<BuilderState | undefined>(undefined);
const BuilderDispatchContext = createContext<React.Dispatch<BuilderAction> | undefined>(undefined);

const initialProducts = productsJson as Product[];

const initialState: BuilderState = {
  currentStep: 1,
  products: initialProducts,
  selectedVariants: buildSelectedVariants(initialProducts),
  quantities: buildQuantities(initialProducts),
};

function initializeBuilderState(state: BuilderState): BuilderState {
  const persistedState = loadPersistedBuilderState();
  if (!persistedState) {
    return state;
  }

  return {
    ...state,
    currentStep: persistedState.currentStep,
    selectedVariants: {
      ...state.selectedVariants,
      ...persistedState.selectedVariants,
    },
    quantities: {
      ...state.quantities,
      ...persistedState.quantities,
    },
  };
}

interface BuilderProviderProps {
  children: ReactNode;
}

export function BuilderProvider({ children }: BuilderProviderProps) {
  const [state, dispatch] = useReducer(builderReducer, initialState, initializeBuilderState);

  return (
    <BuilderStateContext.Provider value={state}>
      <BuilderDispatchContext.Provider value={dispatch}>
        {children}
      </BuilderDispatchContext.Provider>
    </BuilderStateContext.Provider>
  );
}

export function useBuilderState() {
  const context = useContext(BuilderStateContext);
  if (!context) {
    throw new Error('useBuilderState must be used within a BuilderProvider');
  }
  return context;
}

export function useBuilderDispatch() {
  const context = useContext(BuilderDispatchContext);
  if (!context) {
    throw new Error('useBuilderDispatch must be used within a BuilderProvider');
  }
  return context;
}
