import React from 'react'
import cn from 'clsx'
import Header from '../../../header/Header'
import stylesLayout from '../../../Layout.module.scss'
import styles from './Workout.module.scss'
import workoutBg from '../../../../../../public/images/workout.jpg'
const HeaderWorkout = ({ workoutLog, isSuccess }) => {
	return (
		<div
			className={cn(stylesLayout.wrapper, stylesLayout.otherPage)}
			style={{
				backgroundImage: `url(${workoutBg})`,
				height: 356
			}}
		>
			<Header backLink='/workouts' />

			{isSuccess && workoutLog?.workout && (
            <div>
                <time className={styles.time}>{workoutLog.minute + ' min.'}</time>
                <h1 className={stylesLayout.heading}>{workoutLog.workout.name}</h1>
            </div>
)}

		</div>
	)
}

export default HeaderWorkout
