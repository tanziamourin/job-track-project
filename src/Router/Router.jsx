import { createBrowserRouter } from 'react-router';
import MainLayout from '../Layout/MainLayout';
import Home from '../Pages/Home';
import Login from '../Pages/Login';
import Register from '../Pages/Register';

import MyProfile from '../Pages/MyProfile';
import   CareerTips from '../Pages/CareerTips';
import NotFound from '../Pages/NotFound';
import CompanyList from '../Pages/CompanyList';
import About from '../Pages/About';
import Hero from '../Components/Hero';

import ForgotPassword from '../Pages/ForgotPassword';
import AppliedJobs from '../Pages/AppliedJobs';
import CustomerReviews from '../Pages/CustomerReviews';
import Statistics from '../Components/Statistics';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, 
    errorElement: <NotFound />, // Use custom NotFound page
    children: [
      {
        index: true,
        path: '/',
        Component : Home,
        
      },
      {
        path: '/login',
        Component:Login ,
      },
      {
        path: '/register',
        Component:Register ,
      },
      {path :'/forgot-password',
        Component: ForgotPassword
      },
      {
        path: '/hero',
        Component:Hero ,
      },
      {
        path : '/about',
        Component : About,

      },
      {
        path: '/companies',
        Component: CompanyList,
      },
      {
        path: '/my-profile',
        Component: MyProfile ,
      },
     {
      path : '/career-tips',
      Component : CareerTips,
      
     },
     {
      path : '/applied-jobs',
      Component : AppliedJobs,
      
     },
     {
      path : '/customer-reviews',
      Component : CustomerReviews,
     },
     {
      path : '/statistics',
      Component : Statistics,
     }
    ],
  },
]);
