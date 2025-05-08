import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProfile from "../Pages/MyProfile";
import CareerTips from "../Pages/CareerTips";
import NotFound from "../Pages/NotFound";
import CompanyList from "../Pages/CompanyList";
import About from "../Pages/About";
import Hero from "../Components/Hero";
import ForgotPassword from "../Pages/ForgotPassword";
import AppliedJobs from "../Pages/AppliedJobs";
import CustomerReviews from "../Pages/CustomerReviews";
import Statistics from "../Components/Statistics";
import PrivateRoutes from "../Router/PrivateRoutes";
import CompanyDetails from "../Pages/CompanyDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
     
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/hero",
        element: <Hero />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path : "company-list",
        element : <CompanyList></CompanyList>
      },
      {
        path: "/company/:id",
        element: (
          <PrivateRoutes>
            <CompanyDetails />
          </PrivateRoutes>
        ),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoutes>
            <MyProfile></MyProfile>
          </PrivateRoutes>
        ),
      },
      {
        path: "/career-tips",
        element: <CareerTips />,
      },
    
      {
        path: "/applied-jobs",
        element: <AppliedJobs />,
      },
      {
        path: "/customer-reviews",
        element: <CustomerReviews />,
      },
      {
        path: "/statistics",
        element: <Statistics />,
      },
    ],
  },
]);
