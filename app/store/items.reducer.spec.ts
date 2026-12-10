import { itemsReducer, initialCafeOrderState } from './items.reducer';

describe('itemsReducer (Cafetería Modelo 3)', () => {
  it('debe devolver el estado inicial de la orden', () => {
    const state = itemsReducer(undefined, { type: '@@INIT' } as any);
    expect(state).toEqual(initialCafeOrderState);
  });

  it('debe agregar una bebida o producto al agregar ADD_COFFEE_ITEM', () => {
    const nextState = itemsReducer(initialCafeOrderState, {
      type: 'ADD_COFFEE_ITEM',
      payload: 'Latte Vainilla'
    });

    expect(nextState.items.length).toBe(1);
    expect(nextState.items[0]).toBe('Latte Vainilla');
    expect(nextState.lastAction).toBe('ADD_COFFEE_ITEM');
  });

  it('debe limpiar los productos de la orden con CLEAR_ORDER', () => {
    const stateWithItems = {
      items: ['Americano', 'Croissant'],
      lastAction: 'ADD_COFFEE_ITEM'
    };

    const clearedState = itemsReducer(stateWithItems, { type: 'CLEAR_ORDER' });
    expect(clearedState.items).toEqual([]);
    expect(clearedState.lastAction).toBe('CLEAR_ORDER');
  });
});
