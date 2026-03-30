/* createBrowserRouter function hepls us to create our Routes that
   we wanna support in this application. 
   Routes are simply path <=> component mappings.


*/

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './pages/Home';
import ProductsPage from './pages/Products';
import RootLayout from './pages/Root';
import ErrorPage from './pages/Error';
import ProductDetailPage from './pages/ProductDetail';

/*
   we call createBrowserRouter fn and pass an array of route definition objects.
   Each Object reprents one Route and we add some properties that define the route 
   characteristics.
*/

/*
We need a constant (router) which the createBrowserRouter() returns , to tell React that 
the Router should be loaded and should render the appropiate pages to the screen, and 
for that we need a (RouterProvider) component provided by react-router-dom.
*/

const router = createBrowserRouter([
  //This Route acts as a wrapper to these children Routes
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      // { path: '' , element: <HomePage /> },
      { index: true ,  element: <HomePage /> },  // index Route is the default Route that should be loaded if the parent routes path is active.
      { path: '/products', element: <ProductsPage /> },

      //Adding different Routes for different products is not a good approach
      // { path: '/products/product-1' , element: <ProductDetailPage />},
      // { path: '/products/product-2' , element: <ProductDetailPage />},
      // { path: '/products/product-3' , element: <ProductDetailPage />}
      
      //React Router dom supports dynamic path parameters, we add a parameter to a path(dynamic path segment)

      { path: '/products/:productId' , element: <ProductDetailPage />}


    ]
  },
])
 
function App() {
  return <RouterProvider router={router} />;
  //After providing the Router , the Router will take a look at the URL
  //and see what the currently active path is , and load the appropriate element.
}


export default App;
