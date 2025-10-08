import React from 'react'
import styles from '../alert/Alert.module.scss'
import cn from 'clsx'


const Alert = ({ type = 'success', text }) => {
  const displayText = typeof text === 'string' ? text : JSON.stringify(text, null, 2)

  return (
    <div className={cn(styles.alert, styles[type], {
        [styles.error]: type === 'error',
        [styles.warning]: type === 'warning',
        [styles.info]: type === 'info',
    })}>
      {displayText}
    </div>
  )
}
export default Alert