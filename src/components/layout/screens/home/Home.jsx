import { useNavigate} from "react-router-dom";
import Button from '../../ui/button/Button.jsx'
import Layout from "../../Layout"
import styles from '../home/Home.module.scss'
import { useAuth } from "../../../../hooks/UseAuth.js";
import Statistics from "../profile/statistics/Statistics.jsx";


function Home() {
  const {isAuth} = useAuth()
  const navigate = useNavigate()
  return (
    <Layout bgImage='/images/man-6816738_1280.jpg'>
      <Button clickHandler={() => navigate(isAuth ? '/new-workout' : '/auth')}>
        {isAuth ? 'Start workout' : 'Sign in'}
      </Button>

      <h1 className={styles.heading}>Exercises for the shoulders</h1>
      <Statistics />
    </Layout>
  )
}
export default Home;