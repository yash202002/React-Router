//This Outlet component marks the place where the child Route elements should be rendered to.
import { Outlet } from 'react-router-dom';


import MainNavigation from '../components/MainNavigation';

//This component helps to add layouts to add a navigation bar.
function RootLayout() {
    return (
        <>
            <MainNavigation />
            <main>
            <Outlet />
            </main>
            
        </>
    )
}

export default RootLayout;