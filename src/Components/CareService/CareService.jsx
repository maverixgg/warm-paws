import React from 'react';


const CareService = ({ pet }) => {
    const { serviceName, image, rating, price } = pet
    return (
            <div className="card max-w-[340px] shadow-sm bg-white">
                <figure className='py-2 overflow-hidden rounded-xl aspect-video'>
                    <img
                        src={image}
                        alt="Shoes"
                        className='max-w-[280px] object-cover object-center h-full rounded-b-full' />
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-black">
                        {serviceName}
                    </h2>
                    <div className="card-actions justify-between">
                        <div className="badge bg-[#F1F5E8] text-[#00D390] border-none">
                            $ {price}
                        </div>
                        <div className="badge bg-[#F1F5E8] border-none text-[#FF8811]">
                            {rating}
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default CareService;