import { Link } from "react-router-dom"
import { useAuth } from "../../auth/AuthContext"

export function Header(){
    const {user, logout} = useAuth()
    return(
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 25px',
            borderBottom: '1px solid black'
        }}>
            <nav style={{display: 'flex', gap: '15px'}}>
                <Link to='/'>главная</Link>
                <Link to='/profile'>Профиль</Link>
            </nav>

            <div>
                {user ? (
                    <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
                        <span>
                            {user.name} <strong>({user.role})</strong>
                        </span>
                        <button onClick={logout}>Выйти</button>
                    </div>
                ): (
                    <Link to='/login'>Войти</Link>
                )}
                
            </div>
        </header>
    )
}