import { create } from 'zustand'

export const useBoardStore = create((set, get) => ({
  columns: { todo: [], in_progress: [], done: [] },
  setColumns: (columns) => set({ columns }),
  moveCard: (cardId, fromColumn, toColumn) => {
    const columns = { ...get().columns }
    const fromCards = [...columns[fromColumn]]
    const cardIndex = fromCards.findIndex(c => c.id === cardId)
    if (cardIndex === -1) return
    const [card] = fromCards.splice(cardIndex, 1)
    card.column = toColumn
    const toCards = [...columns[toColumn], card]
    set({ columns: { ...columns, [fromColumn]: fromCards, [toColumn]: toCards } })
  },
}))
