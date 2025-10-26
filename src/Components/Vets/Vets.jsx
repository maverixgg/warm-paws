import React from 'react';

const VETERINARY_EXPERTS = [
    {
        id: 1,
        name: 'Dr. Emily Chen, DVM',
        specialty: 'Feline & Exotic Health',
        bio: 'A graduate of Cornell, Dr. Chen specializes in preventative care and behavioral enrichment for cats and small exotic pets. She is passionate about nutrition.',
        imageUrl: 'https://placehold.co/400x400/2563EB/ffffff?text=EC',
    },
    {
        id: 2,
        name: 'Dr. Marcus Johnson',
        specialty: 'Orthopedics & Surgery',
        bio: 'With over 15 years of experience, Dr. Johnson leads our surgical department and focuses on advanced orthopedic procedures and rehabilitation.',
        imageUrl: 'https://placehold.co/400x400/059669/ffffff?text=MJ',
    },
    {
        id: 3,
        name: 'Dr. Sofia Rodriguez',
        specialty: 'Canine Wellness & Geriatrics',
        bio: 'Dr. Rodriguez provides compassionate care for senior dogs and manages chronic conditions like arthritis and diabetes. She enjoys hiking with her two labs.',
        imageUrl: 'https://placehold.co/400x400/9333EA/ffffff?text=SR',
    },
];

const Vets = () => {
    return (
        <section className="p-6 bg-gray-50 rounded-xl shadow-lg">
            <h2 className="text-3xl font-extrabold text-green-700 mb-8 border-b-2 border-green-100 pb-2">
                🩺 Meet Our Expert Vets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {VETERINARY_EXPERTS.map((vet) => (
                    <div key={vet.id} className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition duration-300">
                        <img
                            src={vet.imageUrl}
                            alt={`Portrait of ${vet.name}`}
                            className="w-24 h-24 object-cover rounded-full mb-4 border-4 border-green-500"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/AAAAAA/000000?text=Vet" }}
                        />
                        <h3 className="text-xl font-bold text-gray-900 text-center mb-1">{vet.name}</h3>
                        <p className="text-sm font-medium text-green-600 mb-3 uppercase tracking-wider">{vet.specialty}</p>
                        <p className="text-gray-600 text-center text-sm">{vet.bio}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Vets;