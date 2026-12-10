export interface CafeOrderState {
  items: string[];
  lastAction: string;
}

export const initialCafeOrderState: CafeOrderState = {
  items: [],
  lastAction: 'INIT'
};

export type CafeOrderAction =
  | { type: 'ADD_COFFEE_ITEM'; payload: string }
  | { type: 'REMOVE_LAST_ITEM' }
  | { type: 'CLEAR_ORDER' };

export function itemsReducer(
  state: CafeOrderState = initialCafeOrderState,
  action: CafeOrderAction
): CafeOrderState {
  switch (action.type) {
    case 'ADD_COFFEE_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
        lastAction: 'ADD_COFFEE_ITEM'
      };
    case 'REMOVE_LAST_ITEM':
      return {
        ...state,
        items: state.items.slice(0, -1),
        lastAction: 'REMOVE_LAST_ITEM'
      };
    case 'CLEAR_ORDER':
      return {
        ...state,
        items: [],
        lastAction: 'CLEAR_ORDER'
      };
    default:
      return state;
  }
}
