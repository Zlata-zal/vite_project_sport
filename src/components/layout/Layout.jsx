import React from 'react'
import Header from '../layout/header/Header'
import cn from 'clsx'
import styles from '../layout/Layout.module.scss'
import { useCheckToken } from '../../hooks/UseCheckToken'

const Layout = ({children, bgImage, heading='', backLink='/'}) => {
  useCheckToken()
  return (
    <section className={cn(styles.wrapper, {
        [styles.otherPage]: !!heading,
    })}
    style={{backgroundImage: `url(${bgImage})`}}>
        <Header backLink={backLink}/>
        {heading && <h1 className={styles.heading}>{heading}</h1>}
        {children && <div>{children}</div>}
    </section>
  )
}
export default Layout