import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useState } from "react";
import styles from './LoginPage.module.css'

export function LoginPage(){
    const {user, login} = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMessage, seterrorMessage] = useState('')

    if(user){
        return <Navigate to='/profile' replace/>
    }

    function handleSubmit(event: React.FormEvent){
        event.preventDefault()

        const result = login(email, password)

        if(result.success){
            seterrorMessage('')
            navigate('/profile', {replace: true})
            return
        }
        seterrorMessage(result.message ?? 'Неизвестная ошибка')
    }

    return(
        <div className={styles.div}>
            <h1>Вход</h1>

            <p className={styles.p}>Тестовые аккаунты</p>
            <ul className={styles.ul}>
                <li>admin@test.com / 1234</li>
                <li>user@test.com / 123</li>
            </ul>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label>Email
                    <input 
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        className={styles.input}
                        placeholder="Введите email"
                    />
                </label>
                 <label>Password
                    <input 
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className={styles.input}
                        placeholder="Введите пароль"
                    />
                </label>
                <button type="submit" className={styles.button}>Войти</button>
                {errorMessage && (
                    <p className={styles.error}>{errorMessage}</p>
                )}
            </form>
        </div>
    )
}