import React from 'react'
import styles from '../alert/Alert.module.scss'
import cn from 'classnames'


const Alert = ({type = 'success', text}) => {
  return (
    <div className={cn(styles.alert, styles[type], {
        [styles.error]: type === 'error',
        [styles.warning]: type === 'warning',
        [styles.info]: type === 'info',

    })}>{text}</div>
  )
}

export default Alert