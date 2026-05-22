import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPages/ErrorPage";
import Root from "../Root/Root";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import ProfileDashboard from "../pages/ProfileDashboard/ProfileDashboard";
import AdminDashboard from "../pages/AdminDashboard/AdminDashboard.jsx";
import DonorForm from "../pages/DonorFrom/DonorFrom";
import FindDonors from "../pages/FindDonors/FindDonors";
import PrivateRoute from "./privateRoutes";



 export const router = createBrowserRouter([
  {
      path: "/",
      element:<Root></Root>,
      errorElement: <ErrorPage></ErrorPage>,
      children:[
    {
      index: true,
      element: <Home></Home>
    },
    {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile",
        element: <ProfileDashboard />,
      },
      {
        path: "/admin",
        element: <AdminDashboard />,
      },
      {
        path: "/donate",
        element: <PrivateRoute><DonorForm /></PrivateRoute>,
      },
      {
        path: "/donors",
        element: <PrivateRoute><FindDonors /></PrivateRoute>,
      }
   ]
  }
]);