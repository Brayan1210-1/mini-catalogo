import { HashRouter, Route, Routes } from "react-router-dom";
import { NavBar } from "../components/Navbar";
import LoginPage from "../pages/LoginPage";
import ProductsPage from "../pages/ProductsPage";

const AppRoute = () => {
    return (
        <HashRouter>
            <Routes>
                <Route element={<NavBar />} >

                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/productos" element={<ProductsPage />} />
                    <Route path="*" element={<h1>ruta no encontrada</h1>} />

                </Route>
            </Routes>


        </HashRouter>
    )
}
export default AppRoute;