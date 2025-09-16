
import styles from '../hamburger/Hamburger.module.scss'
import { PiTextAlignRightLight } from "react-icons/pi";
import { MdOutlineClose } from "react-icons/md";
import Menu from '../hamburger/Menu'
import { useOnClickOutside } from "../../../hooks/UseOutSide.js";

const Hamburger = () => {
    
    const {isShow, ref, setIsShow} = useOnClickOutside(false);
    return (
    <div className={styles.wrapper} ref={ref}>
        <button onClick={() => setIsShow(!isShow)}>
            {isShow ? <MdOutlineClose/> : <PiTextAlignRightLight />}
        </button>
        <Menu isShow={isShow} setIsShow={setIsShow}/>
    </div>)
}

export default Hamburger