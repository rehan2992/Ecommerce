import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";

 

function ShopingLayout() {
    return ( 
        <div>
            {/* Common header */}
            <ShoppingHeader/>
            <main>
                <Outlet/>
            </main>
        </div>
     );
}

export default ShopingLayout;