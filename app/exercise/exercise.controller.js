import asyncHandler from 'express-async-handler'
import { prisma } from '../prisma.js'


export const createNewExercise = asyncHandler(async (req, res) => {
  let { name, times, iconPath } = req.body

  console.log('Body received:', req.body)

  // Проверка обязательных полей
  if (!name || !iconPath) {
    res.status(400)
    throw new Error('Name and iconPath are required!')
  }

  // Приведение times к числу 
  times = Number(times)
  if (isNaN(times) || times <= 0) {
    res.status(400)
    throw new Error('Times must be a positive number!')
  }

  const exercise = await prisma.exercise.create({
    data: {
      name,
      times,
      iconPath
    }
  })

  console.log(' Created exercise:', exercise)
  res.json(exercise)
})


export const updateExercise = asyncHandler(async (req, res) => {
  let { name, times, iconPath } = req.body

  console.log('Body received for update:', req.body)

  // Проверка 
  if (!name || !iconPath) {
    res.status(400)
    throw new Error('Name and iconPath are required!')
  }

  times = Number(times)
  if (isNaN(times) || times <= 0) {
    res.status(400)
    throw new Error('Times must be a positive number!')
  }

  try {
    const exercise = await prisma.exercise.update({
      where: { id: +req.params.id },
      data: { name, times, iconPath }
    })
    console.log('Exercise updated:', exercise)
    res.json(exercise)
  } catch (error) {
    res.status(404)
    throw new Error('Exercise not found!')
  }
})

export const deleteExercise = asyncHandler(async (req, res) => {
  try {
    const exercise = await prisma.exercise.delete({
      where: { id: +req.params.id }
    })
    console.log('Exercise deleted:', exercise.id)
    res.json({ message: 'Exercise deleted!' })
  } catch (error) {
    res.status(404)
    throw new Error('Exercise not found!')
  }
})


export const getExercises = asyncHandler(async (req, res) => {
  const exercises = await prisma.exercise.findMany({
    orderBy: { createdAt: 'desc' }
  })
  console.log('Fetched exercises:', exercises.length)
  res.json(exercises)
})
