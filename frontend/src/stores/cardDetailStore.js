import { create } from 'zustand'

export const useCardDetailStore = create((set, get) => ({
  subtasksByCard: {},
  counterByCard: {},

  getSubtasks: (cardId) => get().subtasksByCard[cardId] || [],
  getCounter: (cardId) => get().counterByCard[cardId] || 0,

  addSubtask: (cardId, word) =>
    set((s) => ({
      subtasksByCard: {
        ...s.subtasksByCard,
        [cardId]: [...(s.subtasksByCard[cardId] || []), word],
      },
    })),

  clearSubtasks: (cardId) =>
    set((s) => ({
      subtasksByCard: { ...s.subtasksByCard, [cardId]: [] },
    })),

  incrementCounter: (cardId) =>
    set((s) => ({
      counterByCard: {
        ...s.counterByCard,
        [cardId]: (s.counterByCard[cardId] || 0) + 1,
      },
    })),
}))
