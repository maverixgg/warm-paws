import React from 'react';

const WINTER_CARE_TIPS = [
    { id: 1, title: 'Paw Protection', tip: 'Apply a pet-safe balm to paws before walks to prevent cracking and irritation from salt and ice. Always check paws for redness after a walk.' },
    { id: 2, title: 'Stay Hydrated', tip: 'Pets often drink less in cold weather. Ensure their water bowl is always full and that outdoor bowls aren’t frozen. Consider an indoor fountain.' },
    { id: 3, title: 'Cozy Shelter', tip: 'Keep pets indoors as much as possible. If they must go out, provide a warm, dry shelter elevated off the ground with thick bedding.' },
    { id: 4, title: 'Calorie Check', tip: 'Outdoor dogs may need slightly more food to maintain energy, but indoor pets might need less due to lower activity. Consult your vet.' },
];

const Tips = () => {
    return (
        <section className="p-6 bg-white rounded-xl shadow-lg mb-12">
            <h2 className="text-3xl font-extrabold text-blue-700 mb-6 border-b-2 border-blue-100 pb-2">
                ❄️ Winter Care Tips for Pets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {WINTER_CARE_TIPS.map((tip) => (
                    <div key={tip.id} className="p-5 bg-blue-50 rounded-lg border-l-4 border-blue-500 hover:shadow-md transition duration-300">
                        <h3 className="text-xl font-semibold text-blue-800 mb-2">{tip.title}</h3>
                        <p className="text-gray-700 text-base">{tip.tip}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Tips;