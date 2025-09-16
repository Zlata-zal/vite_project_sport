import styles from '../hamburger/Hamburger.module.scss'
import cn from 'clsx'
import {menu} from '../hamburger/menu.data'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../hooks/UseAuth'
import Cookies from 'js-cookie'
import { TOKEN } from '../../../app.constants'



const Menu = ({isShow, setIsShow}) => {
    const {setIsAuth} = useAuth()
    const logoutHandler = () => {
        Cookies.remove(TOKEN)
        setIsAuth(false)
        setIsShow(false)
    }
    return (
        <nav className={cn(styles.menu, {
            [styles.show]: isShow
        })}>
            <ul>
                {menu.map((item, index) => (
                    <li key={`_menu_${index}`}>
                        <Link to={item.link}>{item.title}</Link>
                    </li>
                ))}
                <li>
                    <button onClick={logoutHandler}>Logout</button>
                </li>
            </ul>
        </nav>
        
    )
}

export default Menu