import { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action){
  switch(action.type){
    case "ADD": {
      const key = `${action.item.id}-${action.item.size}-${action.item.color}`;
      const existing = state.items.find(i => i.key === key);
      let items;
      if(existing){
        items = state.items.map(i => i.key === key ? { ...i, qty: i.qty + action.qty } : i);
      } else {
        items = [...state.items, { key, qty: action.qty, ...action.item }];
      }
      const total = items.reduce((s, i) => s + i.qty * i.price, 0);
      return { items, total };
    }
    case "REMOVE": {
      const items = state.items.filter(i => i.key !== action.key);
      const total = items.reduce((s, i) => s + i.qty * i.price, 0);
      return { items, total };
    }
    case "CLEAR":
      return { items: [], total: 0 };
    default:
      return state;
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });
  const api = useMemo(() => ({
    items: state.items,
    total: state.total,
    add: (item, qty = 1) => dispatch({ type: "ADD", item, qty }),
    remove: (key) => dispatch({ type: "REMOVE", key }),
    clear: () => dispatch({ type: "CLEAR" })
  }), [state]);
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(){
  const ctx = useContext(CartContext);
  if(!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


