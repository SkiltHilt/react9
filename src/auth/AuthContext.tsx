import { createContext, useContext, useEffect, useMemo, useState} from 'react'

export type userRole = 'user' | 'admin'

export type User = {
    id: number
    name: string
    email: string
    role: userRole
}

type AuthContextType = {
    user: User | null
    authChecked: boolean
    login: (email: string, password: string)=>{
        success: boolean
        message?: string
    }
    logout: ()=>void
}

const AuthContext = createContext<AuthContextType | null>(null)
const STORAGE_KEY = 'auth_user'

export function AuthProvider({children}: {children: React.ReactNode}){
    const [user, setUser] = useState<User | null>(null)
    const [authChecked, setauthChecked] = useState(false)

    useEffect(()=>{
        const raw = localStorage.getItem(STORAGE_KEY)

        if(raw){
            try{
                const parse: User = JSON.parse(raw)
                setUser(parse)
            } catch{
                localStorage.removeItem(STORAGE_KEY)
            }
        }

        setauthChecked(true)
    }, [])

    function login(email: string, password: string){
        if(!email.trim() || !password.trim()){
            return {success: false, message: 'Заполните все поля коректно'}
        }

        //fetch(...)

        //server
        const accounts = [
            {
                email: 'admin@test.com',
                password: '1234',
                id: 1,
                name: 'Администратор Администратович',
                role: 'admin' as userRole
            },
            {
                email: 'user@test.com',
                password: '123',
                id: 2,
                name: 'Пользователь Пользователевич',
                role: 'user' as userRole
            }
        ]
        
        const match = accounts.find( (a)=>a.email === email && a.password === password )
        if(!match){
            return {success: false, message: 'Неверный логин или пароль'}
        }
        
        const loggedUser: User = {
            id: match.id,
            name: match.name,
            email: match.email,
            role: match.role
        }

        //Отправка данных обратно на фронтэнд
        //server

        setUser(loggedUser)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser))
        
        return{success: true}
    }
    
    function logout(){
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }
    
    const value: any = useMemo(
        ()=>({user, authChecked, login, logout}),
        [user, authChecked]
    )
    
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const context = useContext(AuthContext)
    if(!context){
        throw new Error('useAuth должен использоваться внутри AuthProvider')
    }
    return context
}