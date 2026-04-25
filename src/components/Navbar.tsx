import { NavLink, Outlet } from "react-router-dom";

export const NavBar = () => {

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-md transition-colors ${isActive
            ? 'bg-blue-600 text-white font-bold' // Estilo cuando estás en la página
            : 'text-gray-600 hover:bg-gray-100'   // Estilo cuando no estás
        }`;
    return (
        <div className="">
            <header className="bg-white shadow-sm p-4">
                <nav className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold text-green-600">productos</h1>
                    <div>
                        <NavLink to="/login" className={navLinkClass} > Cerrar sersion</NavLink>
                        <NavLink to="/productos" className={navLinkClass}> productos</NavLink>
                    </div>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}