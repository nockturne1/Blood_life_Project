import { Outlet } from "react-router";
import Home from "../pages/Home/Home";
import Navbar from "../Components/Navbar/Navbar";




const Root = () => {
    return (
        <div>
           <div>
                 <Navbar></Navbar>
                 <Outlet/>
            </div> 
        </div>
    );
};

export default Root;