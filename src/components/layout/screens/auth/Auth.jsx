import React, { use } from 'react'
import Layout from '../../Layout'
import Button from '../../ui/button/Button'
import Field from '../../ui/field/Field'
import Loader from '../../ui/Loader'

import styles from '../auth/Auth.module.scss'
import { UseAuthPage } from '../../screens/auth/useAuthPage'
import AuthService from '../../services/auth.service'


const Auth = () => {  
  const {errors, handleSubmit, isLoading,onSubmit,register, setType} = UseAuthPage()
  return( 
    <>
    <Layout heading='Sing in' bgImage='public/images/dumbbell-1966247_1280.jpg'/>
      <div className='wrapper-inner-page'>
        {(isLoading) && <Loader/>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field
            error={errors?.email?.message}
            name='email'
            register={register}
            type="text" 
            options={{required:'Email is required'}}
            placeholder='Email' 
          />
          <Field
            error={errors?.password?.message}
            name='password'
            register={register}
            type="text" 
            options={{required:'Password is required'}}
            placeholder='password' 
          />
          <div className={styles.wrapperButton}>
           <Button clickHandler={() => setType('email')}>Sign in</Button>
           <Button clickHandler={() => setType('register')}>Sign up</Button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Auth                                                  