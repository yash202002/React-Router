import { NavLink } from 'react-router-dom';

/* NavLink is same as link but NavLink has one special behaviour .
   We add className prop to it which takes a function and that function should return the className,
   that css class name that should be added to the anchor tag.
   Now that function automatically receives an object from which we destructure the isActive property
   and this object with isActive property is provided by react-router-dom , 
   and isActive is true if the Link is currently active , if it led to the currently active Route .
*/

import classes from './MainNavigation.module.css';

function MainNavigation() {
    return <header className={classes.header}>
        <nav>
            <ul className={classes.list}>
                <li>
                    <NavLink
                        to="/"
                        className={({isActive}) =>  isActive ? classes.active : undefined }
                        end
                        >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/products"
                        className={({isActive}) =>  isActive ? classes.active : undefined }
                    >
                        Products
                    </NavLink>
                </li>
            </ul>
        </nav>
    </header>
}

export default MainNavigation;