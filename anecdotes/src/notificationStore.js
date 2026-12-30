import { create } from "zustand"

const useNotificationStore = create((set, get) => ({
  message: "",
  actions: {
    setMessage: (message) => set(() => ({ message, })),
    getCurrentMessage: () => get().message
  },
}))

export const useNotification = () => useNotificationStore((state) => state.message)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)
