import { Route, Routes } from "react-router-dom"
import { Header } from "./components/header/Header"
import { LoginPage } from "./pages/LoginPage/LoginPage"
import { ProfilePage } from "./pages/ProfilePage/ProfilePage"
import { HomePage } from "./pages/HomePage/HomePage"
import { ProtectedRoute } from "./auth/ProtectedRoute"

function App() {
    return(
        <div>
            <Header/>
            <main>
                <Routes>
                    <Route path='/' element={<HomePage/>}/>
                    <Route path="/login" element={<LoginPage/>}/>
                        
                          
                    {/*Защищённый роут*/}
                    <Route path="/profile" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>}/>
                </Routes>
            </main>
        </div>
    )
}
export default App