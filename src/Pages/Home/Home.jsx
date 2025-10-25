import React from 'react';
import HeroSlider from '../../Components/HeroSlider/HeroSlider';
import WinterCare from '../../Components/WinterCare/WinterCare';
import { useLoaderData } from 'react-router';

const Home = () => {
    const petData = useLoaderData()
    return (
        <div>
            <HeroSlider></HeroSlider>
            <WinterCare petData={petData} ></WinterCare>
        </div>
    );
};

export default Home;