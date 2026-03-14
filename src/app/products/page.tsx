
import Categories from "../../../components/Categories";
import Footer from "../../../components/Footer";
import NavigationBar from "../../../components/navbar-one";
import Product from "../../../components/Product";

interface User {
  username: string
}

interface Props {
  user: User | null
}
export default function ProductsPage({ user }: Props){
    return(
        <>  
        <div className="px-7">
            <NavigationBar user={user}/>
            <Categories/>
            <h1>All Products Listed specially for u user.username</h1>
            <Product/>
           
        </div>
        <Footer/>
            
        </>
    )
}