import { useAnecdoteActions } from "../store";

const ActionBar = () => {
	const { randomAnecdoteIndex, incrementVote } = useAnecdoteActions()

	return (
		<div>
			<button onClick={incrementVote}>Vote</button>
			<button onClick={randomAnecdoteIndex}>Next anecodote</button>
		</div>
	)
}

export default ActionBar
