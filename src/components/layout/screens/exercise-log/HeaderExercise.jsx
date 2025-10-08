import cn from 'clsx'
import stylesLayout from '../../../layout/Layout.module.scss'
import Header from '../../../layout/header/Header'
import styles from './ExerciseLog.module.scss'

const HeaderExerciseLog = ({ isSuccess, exerciseLog }) => {
  const iconPath = exerciseLog?.exercise?.iconPath || '/images/exercises/default.svg'
  const name = exerciseLog?.exercise?.name || 'Workout'

  return (
    <div
      className={cn(stylesLayout.wrapper, stylesLayout.otherPage)}
      style={{
        backgroundImage: `url('/images/ex-bg-1.jpg')`,
        height: 300
      }}
    >
      <Header
        backLink={isSuccess ? `/workout/${exerciseLog.workoutLog}` : '/workouts'}
      />

      {isSuccess && (
        <div className={styles.heading}>
          <img
            src={import.meta.env.VITE_SERVER_URL + iconPath}
            height="34"
            alt={name}
            draggable={false}
          />
          <h1 className={stylesLayout.heading}>{name}</h1>
        </div>
      )}
    </div>
  )
}

export default HeaderExerciseLog
