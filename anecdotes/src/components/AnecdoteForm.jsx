import { useAnecdoteActions } from "../store";

const AnecdoteForm = ({ notify }) => {
  const { addAnecdote } = useAnecdoteActions()

  const handleSubmit = async (event) => {
    event.preventDefault()
    const content = event.target.content.value
    await addAnecdote(content)
    notify(`You have created ${content}`)
    event.target.reset()
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input type="text" data-testid="new" name="content" />
        </div>
        <input type="submit" />
      </form>
    </div>
  )
}

export default AnecdoteForm
