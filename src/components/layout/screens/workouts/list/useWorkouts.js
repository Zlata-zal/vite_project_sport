import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import WorkoutLogService from '../../../services/workout/workout-log-service'
import WorkoutService from '../../../services/workout/workout.service'
import { useQueryClient } from '@tanstack/react-query'


export const useWorkouts = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data, isSuccess } = useQuery({
    queryKey: ['get workouts'],
    queryFn: () => WorkoutService.getAll(),
    select: ({ data }) => data
  })

  const { mutate, isLoading, isSuccess: isSuccessMutate, error } = useMutation({
    mutationFn: workoutId => WorkoutLogService.create(workoutId),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: ['get workouts'] })
      navigate(`/workout/${data.id}`)
    }
  })

  return {
    data,
    isSuccess,
    mutate,
    isLoading,
    isSuccessMutate,
    error
  }
}