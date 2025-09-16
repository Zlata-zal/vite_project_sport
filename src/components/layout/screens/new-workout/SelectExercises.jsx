import React from 'react'
import { Controller } from 'react-hook-form'
import ReactSelect from 'react-select'
import { useListExercises } from './UseListExercises'
import Loader from '../../ui/Loader'

const SelectExercises = ({ control }) => {
    const { data, isLoading } = useListExercises()

    if (isLoading) return <Loader />

    return (
        <Controller
            name="exerciseIds"
            control={control}
            render={({ field }) => {
                const { value, onChange } = field
                return (
                    <ReactSelect
                        classNamePrefix="select2-selection"
                        placeholder="Exercises..."
                        title="Exercises"
                        options={data.map(({ exercise }) => ({
                            value: exercise.id,
                            label: exercise.name
                        }))}
                        value={value}
                        onChange={onChange}
                        isMulti
                    />
                )
            }}
        />
    )
}

export default SelectExercises
