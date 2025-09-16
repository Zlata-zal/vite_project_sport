import React from 'react'
import styles from './NewExercise.module.scss'
import { useMutation } from '@tanstack/react-query'
import exerciseService from '../../services/exercise/exercise.service'
import Layout from '../../Layout'
import { useForm } from 'react-hook-form'
import Button from '../../ui/button/Button'
import Field from '../../ui/field/Field'
import Loader from '../../ui/Loader'
import cn from 'clsx'
import { Controller } from 'react-hook-form'
import { getIconPath } from '../../services/exercise/icon-path-util'


const data = ['chest', 'shoulder', 'back', 'biceps', 'triceps', 'legs', 'abs']

const NewExercise = () => {

  const { mutate, isSuccess, error, isLoading } = useMutation({
  mutationKey: ['create exercise'],
  mutationFn: (body) => exerciseService.create(body),
  onSuccess: () => reset(),
})


  const {register, handleSubmit, control, formState: { errors }, reset} = useForm({
    mode: 'onChange'
  })
  const onSubmit = (data) => {
    mutate(data)
  }
  return (
    <>
      <Layout
        bgImage="/images/young-woman.jpg"
        heading='Create new exercise'
        backLink='/new-workout'
      />
      <div className='wrapper-inner-page'>
        {error && <Alert type='error' text={error}/>}
        {isSuccess && <Alert type='success' text='Exercise created' />}
        {(isLoading) && <Loader/>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field
            error={errors?.name?.message}
            name='name'
            register={register}
            type="text" 
            options={{required:'Name is required'}}
            placeholder='name' 
          />
          <Field
            error={errors?.times?.message}
            name='times'
            register={register}
            type="number" 
            options={{
              valueAsNumber: true,
              validate: value => value > 0 || 'Times must be number',
              required:'Times is required'}}
            placeholder='Enter times' 
          />
          <Controller
            name='iconPath'
            control={control}
            render={({ field }) => {
              const { value, onChange } = field;
              return (
                <div className={styles.images}>
                  {data.map(name => (
                    <img
                      key={`ex-img-${name}`}
                      src={`/icons/${name}.png`}
                      alt={name}
                      className={cn({ [styles.active]: value === getIconPath(name) })}
                      onClick={() => onChange(getIconPath(name))}
                      draggable={false}
                      height='45'
                    />
                  ))}
                </div>
              )
            }}
          />
          {errors?.iconPath && <div className={styles.error}>{errors?.iconPath.message}</div>}
          <Button>Create</Button>
        </form>
      </div>
    </>
  
  )
}

export default NewExercise