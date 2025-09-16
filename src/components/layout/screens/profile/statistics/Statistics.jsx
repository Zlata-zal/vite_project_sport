import React from 'react'
import styles from './Statistics.module.scss'
import { useProfile } from '../useProfile'


const Statistics = () => {

    const {data} =useProfile() || {}

    const mockStatistics = [
    { label: 'Тренировки', value: 12 },
    { label: 'Калории', value: 2500 },
    { label: 'Вес', value: '85 кг' }
  ]
    const statistics = data?.statistics ?? mockStatistics

  return <div className={styles.wrapper}>
    {statistics.map(stat => (
        <div className={styles.count} key={stat.label}>
            <div className={styles.heading}>{stat.label}</div>
            <div className={styles.number}>{stat.value}</div>
        </div>
    ))}
  </div>
}

export default Statistics