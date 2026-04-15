import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function ProtectedRoute({children}: {children: React.ReactNode}){
    const {user, authChecked} = useAuth()

    if(!authChecked){
        return <p>Проверка авторизации...</p>
    }
    
    if(!user){
        return <Navigate to='/login' replace/>
    }

    return <>{children}</>
}