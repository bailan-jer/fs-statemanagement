import { useAnecdotes, useAnecdoteActions } from "../store";

const AnecdoteList = ({ notify }) => {
  const anecdotes = useAnecdotes()
  const { incrementVote } = useAnecdoteActions()
  const sortedAnecdote = anecdotes.toSorted((a1, a2) => a1.votes > a2.votes ? -1 : 1)

  const handleVote = async (anecdote) => {
    await incrementVote(anecdote.id)
    notify(`You voted '${anecdote.content}'`)
  }

  return (
    <div>
      {sortedAnecdote.map(anecdote => (
        <div key={anecdote.id}>
          <p>{anecdote.content}</p>
          <p>has {anecdote.votes} <button onClick={async () => await handleVote(anecdote)}>Vote</button></p>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
