const baseUrl = "http://localhost:3001/anecdotes"

const getAll = async () => {
  const response = await fetch(baseUrl)
  if (!response.ok) {
    throw new Error("Error fetching all anecdotes")
  }

  return await response.json()
}

const createNew = async (content) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, votes: 0 }),
  })

  if (!response.ok) {
    throw new Error("Error creating new anecdote")
  }

  return await response.json()
}

const update = async (id, anecdote) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(anecdote),
  })

  if (!response.ok) {
    throw new Error(`Error updating anecdote with id ${id}`)
  }

  return await response.json()
}

export default { getAll, createNew, update }
