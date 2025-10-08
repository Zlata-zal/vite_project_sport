import WorkoutService from "../../services/workout/workout.service"
import { useMemo } from "react"
import { useMutation } from '@tanstack/react-query'
import { useForm } from "react-hook-form"

export const useNewWorkout = () => {

    const {register, handleSubmit, control, formState: { errors }, reset} = useForm({
        mode: 'onChange'
    })

    const { mutate, isSuccess, error, isLoading } = useMutation({
    mutationKey: ['create workout'],
    mutationFn: (body) => WorkoutService.create(body),
    onSuccess: () => reset({
        name: '',
        exerciseIds: []
    }),
    })

    const onSubmit = data => {
        mutate({
            name: data.name,
            exerciseIds: data.exerciseIds.map(ex => ex.value)
        })
    }


    return useMemo(() => ({
        register, handleSubmit, error, control, isSuccess, errors, isLoading, onSubmit
    }), [errors, isSuccess, error, isLoading])
 
}