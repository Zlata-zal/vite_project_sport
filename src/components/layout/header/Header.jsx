//import { useAuth } from '../../../hooks/UseAuth';
import styles from '../header/Header.module.scss';
import { FaAngleLeft } from "react-icons/fa6";
import Hamburger from '../hamburger/Hamburger';
import { BiUser } from "react-icons/bi";
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/UseAuth';

const Header = ({backLink = ''}) => {
    const { isAuth } = useAuth();
    const navigate = useNavigate();
    const {pathname} = useLocation()
    return (
    <header className={styles.header}>
        {(pathname !== '/') ? (
        <button onClick={()=>{navigate(backLink)}}>
            <FaAngleLeft fontSize={19}/>
        </button>
        ): 
        <button onClick={()=>{navigate(isAuth ? '/profile' : '/auth')}}>
            <BiUser fontSize={21}/>
        </button>}
        <Hamburger/>
    </header>
    
    )}

export default Header