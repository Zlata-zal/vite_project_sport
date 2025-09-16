import Layout from '../../Layout'
import stylesLayout from '../../Layout.module.scss'
import cn from 'clsx'
import Header from '../../header/Header'
import { useProfile } from './useProfile'
import bgImage from '../../../../../public/images/sportswoman.jpg'
import styles from './Profile.module.scss'
import afterImage from '../../../../../public/images/muscle.jpg'
import Loader from '../../ui/Loader'
import beforeImage from '../../../../../public/images/portrait.jpg'
import Statistics from './statistics/Statistics'


const images = [beforeImage, afterImage]

const Profile = () => {
  const {data, isLoading, error} = useProfile()
  const mockUser = {
    email: 'demo@mail.com',
    name: 'Demo User',
  }

  const user = data ?? mockUser

  return (
    <>
      <div
        className={cn(stylesLayout.wrapper, stylesLayout.otherPage)}
        style={{ backgroundImage: `url(${bgImage})`, height: 356 }}
      >
        <Header />
        <div className={styles.center}>
          {isLoading ? (
            <Loader />
          ) : error ? (
            <div className={stylesLayout.heading}>
              Error: {error.message || 'Failed to load profile'}
            </div>
          ) : (
            <>
              {/* <img src={userImage} alt="Profile" height="56" draggable={false} /> */}
              <h1 className={stylesLayout.heading}>{user?.name || 'Demo User'}</h1>
            </>
          )}
        </div>

         <Statistics />
      </div>
      <div className="wrapper-inner-page" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className={styles.before_after}>
          {images.map((img, index) => (
            <div key={index}>
              <div className={styles.heading}>
                {index === 1 ? 'After' : 'Before'}
              </div>
              <img src={img} alt={index === 1 ? 'after' : 'before'} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
export default Profile
