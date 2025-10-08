import React from 'react'
import styles from './ExerciseLog.module.scss'
import HeaderExerciseLog from '../exercise-log/HeaderExercise'
import TableRow from './table/TableRow'
import TableHeader from './table/TableHeader'
import Loader from '../../../layout/ui/Loader'
import useExerciseLog from '../exercise-log/hooks/useExerciseLog'
import { useCompleteLog } from '../exercise-log/hooks/useCompleteLog'
import ExerciseError from './ExerciseError'
import Alert from '../../../layout/ui/alert/Alert'

const ExerciseLog = () => {
  const {
    exerciseLog,
    isLoading,
    isSuccess,
    errorChange,
    getState,
    onChangeState,
    toggleTime
  } = useExerciseLog()

  const { completeLog, errorCompleted } = useCompleteLog()

  const safeExerciseLog = exerciseLog || {
    id: null,
    times: [],
    exercise: { iconPath: '/images/exercises/default.svg', name: 'Workout' },
    workoutLog: null
  }

  const handleCompleteAll = () => {
    if (!safeExerciseLog) return
    const body = { isCompleted: true }
    completeLog(body)
  }

  return (
    <>
      <HeaderExerciseLog exerciseLog={safeExerciseLog} isSuccess={isSuccess} />

      <div className="wrapper-inner-page" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <ExerciseError errors={[errorChange, errorCompleted]} />

        {isLoading ? (
          <Loader />
        ) : (
          <div className={styles.wrapper}>
            <TableHeader />

            {safeExerciseLog.times?.length > 0 ? (
  			safeExerciseLog.times.map((item) => (
    		<TableRow
      			getState={getState}
      			onChangeState={onChangeState}
      			toggleTime={toggleTime}
      			item={item}
     			 key={item.id}
   			 />
  			))
		) : (
  			<Alert type="warning" text="No exercises found" />
			)}

            <button onClick={handleCompleteAll} style={{ marginTop: 20 }}>
              Complete All
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default ExerciseLog
