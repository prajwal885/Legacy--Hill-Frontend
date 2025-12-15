import React from "react";
import Banner from "../../components/Banner";
import Service from '../../components/Service';
import OurVision from '../../components/OurVision'
import CurrentSeries from "../../components/CurrentSeries";
import OurCommunity from "../../components/OurCommunity";
import NextSteps from "../../components/NextSteps";

export default function Home() {
  return (
    <>
  
      <Banner />
   
      <Service/>
         <OurVision/>
         <CurrentSeries/>
         <OurCommunity/>
         <NextSteps/>
    </>
  );
}
