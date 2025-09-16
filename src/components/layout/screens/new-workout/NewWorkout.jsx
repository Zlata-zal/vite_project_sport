import React from 'react'
import styles from './NewWorkout.module.scss'

import Layout from '../../Layout'

import Button from '../../ui/button/Button'
import Field from '../../ui/field/Field'
import Loader from '../../ui/Loader'
import { Controller } from 'react-hook-form'
import { useNewWorkout } from './useNewWorkout'
import { Link } from 'react-router-dom'
import SelectExercises from './SelectExercises'


const NewWorkout = () => {

  
  const {control,errors, error, handleSubmit, isLoading, isSuccess, onSubmit, register} = useNewWorkout()
  return (
    <>
      <Layout
        bgImage="/images/young-woman.jpg"
        heading='Create new workout'
      />
      <div className='wrapper-inner-page'>
        {error && <Alert type='error' text={error}/>}
        {isSuccess && <Alert type='success' text='Workout created successfully' />}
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
          <Link to='/new-exercise' className='dark-link'>
            Add new exercise
          </Link>
          <SelectExercises control={control}/>
          {errors?.iconPath && <div className={styles.error}>{errors?.iconPath.message}</div>}
          <Button>Create</Button>
        </form>
      </div>
    </>
  
  )
}

export default NewWorkout