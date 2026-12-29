import { create } from 'zustand'
import anecdoteService from "./services/anecdotes"

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: "",
  actions: {
    incrementVote: async (anecdoteId) => {
      const anecdote = get().anecdotes.find(anecdote => anecdote.id === anecdoteId)
      const updatedAnecdote = await anecdoteService.update(anecdoteId, { ...anecdote, votes: anecdote.votes + 1 })
      set((state) => ({
        anecdotes: state.anecdotes.map(anecdote => anecdote.id === anecdoteId ? updatedAnecdote : anecdote),
      }))
    },
    addAnecdote: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set((state) => ({
        anecdotes: state.anecdotes.concat(newAnecdote),
      }))
    },
    setFilter: (value) => set(() => ({
      filter: value,
    })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    },
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  return anecdotes.filter(anecdote => anecdote.content.toLowerCase().includes(filter.toLowerCase()))
}
export const useAnecdoteFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
