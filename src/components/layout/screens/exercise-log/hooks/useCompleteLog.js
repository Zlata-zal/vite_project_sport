import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import ExerciseLogService from '../../../services/exercise/exercise-log-service'

export const useCompleteLog = () => {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { mutate, error: errorCompleted } = useMutation({
    mutationFn: (body) => {
      console.log('completeLog body:', body, 'logId:', id)
      return ExerciseLogService.complete(id, body)
    },
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries(['get exercise log', id])
      navigate(`/workout/${data.workoutLogId}`)
    }
  })

  return { completeLog: mutate, errorCompleted }
}
