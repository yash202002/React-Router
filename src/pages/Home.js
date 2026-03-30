//We import Link Component to create a link
/*
Link Component under the hood renders an anchor element but it basically listens for 
clicks on that element , prevents the Browser default of sending a HTTP request if the 
link is clicked , and instead takes a look at the route definitions to update the page
accordingly and load the appropriate content.
It will also change the URL but without changing the HTTP request.
That is how we should navigate between pages with react-router-dom.
*/

import { Link , useNavigate } from 'react-router-dom';

/*
We call useNavigate hook to get access to a navigate function,
and this navigation fn is called to trigger a navigation action,
so to switch to a different Route from inside your code programatically.
*/



function HomePage() {
    const navigate = useNavigate();

    function navigateHandler() {
     navigate('/products');
    }
    return (
        <>
            <h1>My Home Page</h1>
            <p>Go to <Link to="/products">the list of products</Link></p>
            <p>
                <button onClick={navigateHandler}>Navigate</button>
            </p>
        </>
    )
}

export default HomePage;