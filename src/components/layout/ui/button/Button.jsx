import React from 'react'
import styles from '../button/Button.module.scss'
import cn from 'clsx'

const Button = ({children, clickHandler=null, size='xl'}) => {
  return (
    <div className={styles.wrapper}>
        <button className={cn(styles.button, styles[size])} onClick={clickHandler}>
            {children}
        </button>
    </div>
  )
}

export default Button