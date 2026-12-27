import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
	const { addAnecdote } = useAnecdoteActions()
	const handleSubmit = (event) => {
		event.preventDefault()
		const content = event.target.content.value
		addAnecdote(content)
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
