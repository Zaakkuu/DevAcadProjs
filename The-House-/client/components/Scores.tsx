import {
  useQuery,
  useMutation,
  useQueryClient,
  MutationFunction,
} from '@tanstack/react-query'
import { getScores } from '../apis/scores.ts'

export function useScores() {
  // getting all of the data from the api
  const query = useQuery({ queryKey: ['Scores'], queryFn: getScores })
  return {
    ...query,
    isLoadingScores: query.isLoading,
    isErrorScores: query.isError,
  }
}

export function useScoresMutation<TData = unknown, TVariables = unknown>( // use mutation function
  mutationFn: MutationFunction<TData, TVariables>,
) {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Scores'] })
    },
  })

  return mutation
}

export default function ScoreList(): JSX.Element {
  const { data: scores, isPending, isError, error } = useScores()

  if (isError) {
    return <div> ERROR: No games played {error.message}</div>
  }
  if (isPending) {
    return <div> Loading... </div>
  }
  return (
    <>
      <div>
        <table id="table">
          <thead>
            <tr>
              <td>
                <strong>ID</strong>
              </td>
              <td>
                <strong>Outcome</strong>
              </td>
            </tr>
          </thead>
          <tbody>
            {' '}
            {scores.map((score) => (
              <tr key={score.id}>
                <td>{score.id}</td>
                <td>{score.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
