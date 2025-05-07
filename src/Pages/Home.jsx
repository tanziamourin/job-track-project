import React, { useEffect } from "react";
import Hero from "../Components/Hero";
import CompanyList from "./CompanyList";

import CustomerReviews from "./CustomerReviews";
import Statistics from "../Components/Statistics";

const Home = () => {
     useEffect(() => {
            document.title = "Home | JobTrack";
          }, []);
  return (
    <div>
     
      <Hero></Hero>
      <CompanyList></CompanyList>
      <CustomerReviews></CustomerReviews> 
      <Statistics></Statistics>
    </div>
  );
};

export default Home;
