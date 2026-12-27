import { useAnecdotes, useAnecdoteActions } from "../store";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { incrementVote } = useAnecdoteActions()
  const sortedAnecdote = anecdotes.toSorted((a1, a2) => a1.votes > a2.votes ? -1 : 1)

  return (
    <div>
      {sortedAnecdote.map(anecdote => (
        <div key={anecdote.id}>
          <p>{anecdote.content}</p>
          <p>has {anecdote.votes} <button onClick={() => incrementVote(anecdote.id)}>Vote</button></p>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
