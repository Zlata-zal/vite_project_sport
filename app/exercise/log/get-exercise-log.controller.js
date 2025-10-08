import asyncHandler from 'express-async-handler'
import { prisma } from '../../prisma.js'
import { addPrevValues } from './add-prev-values.util.js'

export const getExerciseLog = asyncHandler(async (req, res) => {
	const logId = +req.params.id

	const exerciseLog = await prisma.exerciseLog.findUnique({
		where: { id: logId },
		include: {
			exercise: true,
			times: { orderBy: { id: 'asc' } }
		}
	})

	if (!exerciseLog) {
		res.status(404)
		throw new Error('Exercise Log not found!')
	}

	// находим предыдущий выполненный лог
	const prevExerciseLog = await prisma.exerciseLog.findFirst({
		where: {
			exerciseId: exerciseLog.exerciseId,
			userId: req.user.id,
			isCompleted: true
		},
		orderBy: { createdAt: 'desc' },
		include: { times: true }
	})

	res.json({
		...exerciseLog,
		times: addPrevValues(exerciseLog, prevExerciseLog)
	})
})
