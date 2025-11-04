import React from 'react';
import CareService from '../CareService/CareService';

const WinterCare = ({ petData }) => {
    return (
        <div>
            <div className='max-w-11/12 m-auto text-center p-10 space-y-6'>
                <h1 className='text-2xl font-bold'>Popular Wintercare Services</h1>
                <div className='flex justify-center items-center'>
                    <div className='grid grid-cols-3 gap-x-10 gap-y-6 max-sm:grid-cols-1 max-lg:grid-cols-2'>
                        {
                            petData.map(pet => <CareService pet={pet} key={pet.serviceId}></CareService>)
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WinterCare;