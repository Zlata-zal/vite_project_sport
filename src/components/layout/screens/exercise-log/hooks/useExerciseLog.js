import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ExerciseLogService from '../../../services/exercise/exercise-log-service'
import { useUpdateLogTime } from './useUpdateLogTime'

export const useExerciseLog = () => {
  const { id } = useParams() // exerciseId
  const queryClient = useQueryClient()
  const [times, setTimes] = useState([])

  const { errorChange, updateTime } = useUpdateLogTime()

  // Мутация для создания нового лога
  const createLogMutation = useMutation({
    mutationFn: () => ExerciseLogService.create(id),
    onSuccess: (data) => {
      setTimes(data.times || [])
      queryClient.setQueryData(['get exercise log', id], data)
    }
  })

  // Получаем лог
  const { data: exerciseLog, isLoading, isError } = useQuery({
    queryKey: ['get exercise log', id],
    queryFn: () => ExerciseLogService.getById(id),
    enabled: !!id,
    onSuccess: (data) => {
      if (!data) {
        // если лога нет — создаём
        createLogMutation.mutate()
      } else {
        setTimes(data.times || [])
      }
    },
    select: (data) => data // data уже возвращает response.data из Axios
  })

  const getTime = (timeId) => times.find(time => time.id === timeId)
  const getState = (timeId, key) => {
    const time = getTime(timeId)
    return time ? time[key] : key === 'isCompleted' ? false : 0
  }

  const onChangeState = (timeId, key, value) => {
    const newTimes = times.map(t => (t.id === timeId ? { ...t, [key]: value } : t))
    setTimes(newTimes)
  }

  const toggleTime = (timeId, isCompleted) => {
    const time = getTime(timeId)
    if (!time) return
    updateTime({
      timeId,
      body: {
        isCompleted,
        repeat: +time.repeat || 0,
        weight: +time.weight || 0
      }
    })
  }

  return {
    exerciseLog,
    times,
    isLoading,
    isError,
    getState,
    onChangeState,
    toggleTime,
    errorChange
  }
}
export default useExerciseLog