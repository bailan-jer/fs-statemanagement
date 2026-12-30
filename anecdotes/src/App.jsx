import AnecdoteForm from "./components/AnecdoteForm"
import AnecdoteList from "./components/AnecdoteList"
import Notification from "./components/Notification"
import AnecdoteFilter from "./components/AnecdoteFilter"
import { useAnecdoteActions } from "./store"
import { useEffect } from "react";
import { useNotificationActions } from "./notificationStore";

const App = () => {
  const { initialize } = useAnecdoteActions()
  const { setMessage, getCurrentMessage } = useNotificationActions()

  useEffect(() => {
    initialize()
  }, [initialize])

  const notify = (message) => {
    setMessage(message)
    setTimeout(() => {
      if (getCurrentMessage() === message) {
        setMessage("")
      }
    }, 5000)
  }

  return (
    <div>
      <Notification />
      <AnecdoteFilter />
      <h2>Anecdotes</h2>
      <AnecdoteList notify={notify} />
      <AnecdoteForm notify={notify} />
    </div>
  )
}

export default App
