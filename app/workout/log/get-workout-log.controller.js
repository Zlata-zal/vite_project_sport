import asyncHandler from 'express-async-handler'
import { prisma } from '../../prisma.js'
import { calculateMinute } from '../calculate-minute.js'

export const getWorkoutLog = asyncHandler(async (req, res) => {
  const id = +req.params.id
  console.log(' getWorkoutLog called with id =', id)

  // Получаем лог тренировки
  const workoutLog = await prisma.workoutLog.findUnique({
    where: { id },
    include: {
      workout: { include: { exercises: true } },
      exerciseLogs: {
        orderBy: { id: 'asc' },
        include: { exercise: true, times: true } // добавляем times
      }
    }
  })

  if (!workoutLog) {
    res.status(404)
    throw new Error('Workout Log not found!')
  }

  // Формируем объект в формате, который ждёт фронт
  const exerciseLog = workoutLog.exerciseLogs.map((log) => ({
    id: log.id,
    exercise: {
      name: log.exercise.name,
      iconPath: log.exercise.iconPath
    },
    times: log.times.map((t) => ({
      id: t.id,
      weight: t.weight,
      repeat: t.repeat,
      isCompleted: t.isCompleted
    })),
    isCompleted: log.isCompleted,
    repeat: log.repeat,
    weight: log.weight
  }))

  // Отправляем фронту
  res.json({
    id: workoutLog.id,
    workoutLog: workoutLog.workoutId,
    exerciseLogs,
    minute: calculateMinute(workoutLog.workout.exercises.length)
  })
})
