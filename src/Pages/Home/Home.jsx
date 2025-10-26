import React from 'react';
import HeroSlider from '../../Components/HeroSlider/HeroSlider';
import WinterCare from '../../Components/WinterCare/WinterCare';
import { useLoaderData } from 'react-router';
import WinterTips from '../../Components/WinterTips/WinterTips';

const Home = () => {
    const petData = useLoaderData()
    return (
        <div>
            <HeroSlider></HeroSlider>
            <WinterCare petData={petData} ></WinterCare>
            <WinterTips></WinterTips>
        </div>
    );
};

export default Home;