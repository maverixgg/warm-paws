import React from 'react';
import BookServiceForm from '../../Components/BookServiceForm/BookServiceForm';
import WinterCare from '../../Components/WinterCare/WinterCare';
import { useLoaderData } from 'react-router';

const Services = () => {

    const petData = useLoaderData()

    return (
        <>
            <WinterCare petData={petData} ></WinterCare>
            <BookServiceForm></BookServiceForm>
        </>
    );
};

export default Services;