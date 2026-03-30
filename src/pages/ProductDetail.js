//On this page we wanna know , for which product this page was loaded , we wanna know which product Id was used.
//For that React Router Dom gives us useParams hook, this hook gives us a params object , and this params object 
//which contains every dynamic path segment we defined in our Route definition  as a property.
//We can get hold of the data thats encoded in the URL


import { useParams } from "react-router-dom";

function ProductDetailPage() {

    const params = useParams();
    
    return (
        <>
        <h1>Product Details!</h1>
        <p>{params.productId}</p>
        </>
    );
    
}

export default ProductDetailPage;