import { create } from "zustand"

export const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  restaurantId: null,

  addItem: (item) => {
    const { items, restaurantId } = get()

    // Check if item is from different restaurant
    if (restaurantId && restaurantId !== item.restaurantId) {
      // Clear cart if switching restaurants
      set({
        items: [{ ...item, quantity: 1 }],
        restaurantId: item.restaurantId,
        total: item.price,
      })
      return
    }

    const existingItem = items.find((i) => i.id === item.id)

    if (existingItem) {
      const updatedItems = items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      const newTotal = updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

      set({
        items: updatedItems,
        total: newTotal,
      })
    } else {
      const newItems = [...items, { ...item, quantity: 1 }]
      const newTotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

      set({
        items: newItems,
        restaurantId: item.restaurantId,
        total: newTotal,
      })
    }
  },

  removeItem: (itemId) => {
    const { items } = get()
    const updatedItems = items.filter((i) => i.id !== itemId)
    const newTotal = updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

    set({
      items: updatedItems,
      total: newTotal,
      restaurantId: updatedItems.length === 0 ? null : get().restaurantId,
    })
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(itemId)
      return
    }

    const { items } = get()
    const updatedItems = items.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    const newTotal = updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

    set({
      items: updatedItems,
      total: newTotal,
    })
  },

  clearCart: () => {
    set({
      items: [],
      total: 0,
      restaurantId: null,
    })
  },

  getItemCount: () => {
    const { items } = get()
    return items.reduce((sum, item) => sum + item.quantity, 0)
  },
}))
