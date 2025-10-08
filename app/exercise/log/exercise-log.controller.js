import asyncHandler from 'express-async-handler'
import { prisma } from '../../prisma.js'

export const createNewExerciseLog = asyncHandler(async (req, res) => {
  const exerciseId = Number(req.params.id)

  if (!exerciseId) {
    res.status(400)
    throw new Error('Invalid exerciseId')
  }

  if (!req.user?.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  const exercise = await prisma.exercise.findUnique({ where: { id: exerciseId } })
  if (!exercise) {
    res.status(404)
    throw new Error('Exercise not found!')
  }

  const count = Math.max(1, Number(exercise.times) || 1)
  const timesDefault = Array.from({ length: count }).map(() => ({
    weight: 0,
    repeat: 0,
    isCompleted: false
  }))

  console.log('Creating ExerciseLog for user', req.user.id, 'exercise', exerciseId)

  const exerciseLog = await prisma.exerciseLog.create({
    data: {
      user: { connect: { id: req.user.id } },
      exercise: { connect: { id: exerciseId } },
      times: { create: timesDefault }
    },
    include: {
      exercise: true,
      times: { orderBy: { id: 'asc' } }
    }
  })

  console.log('Created ExerciseLog:', exerciseLog.id)
  res.json(exerciseLog)
})
