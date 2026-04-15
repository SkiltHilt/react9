import { useAuth } from "../../auth/AuthContext";
import styles from './ProfilePage.module.css'

export function ProfilePage(){
    const {user} = useAuth()

    if(!user)return null

    return(
        <div className={styles.div}>
            <h1>Профиль</h1>

            <table className={styles.table}>
                <tbody>
                    {
                        (
                            [
                                ['ID', user.id],
                                ['Имя', user.name],
                                ['Email', user.email],
                                ['Роль', user.role]
                            ]
                        ).map(([label, value]) =>(
                            <tr key={label}>
                                <td className={styles.tdLabel}>{label}</td>
                                <td className={styles.tdValue}>{value}</td>
                            </tr>
                        )
                            
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}