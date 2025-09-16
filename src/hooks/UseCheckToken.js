import {useEffect} from "react";
import { useAuth } from "./UseAuth";
import { useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { TOKEN } from "../app.constants";
export const useCheckToken = () => {
    const {setIsAuth, isAuth} = useAuth();
    const {pathname} = useLocation();
    useEffect(( ) => {
            const taken = Cookies.get(TOKEN);
            if (!taken) setIsAuth(false)
        }, [pathname, isAuth])
}