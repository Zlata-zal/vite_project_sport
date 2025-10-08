import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useParams } from 'react-router-dom'
import ExerciseLogService from '../../../services/exercise/exercise-log-service'

export const useUpdateLogTime = () => {
  const { id } = useParams()
  const queryClient = useQueryClient()

  const { mutate, error: errorChange } = useMutation({
    mutationFn: ({ timeId, body }) => {
      console.log('updateTime body:', body, 'timeId:', timeId, 'logId:', id)
      return ExerciseLogService.updateTime(timeId, body)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['get exercise log', id])
    }
  })

  return { updateTime: mutate, errorChange }
}
