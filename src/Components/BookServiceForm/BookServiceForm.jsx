import React from 'react';
import { Mail, User, Clock } from 'lucide-react';
import { toast } from 'react-toastify';

const BookServiceForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast("Your Form has been submitted successfully")
        e.target.reset()
    };

    return (
        <div className='py-16'>
            <section className="p-6 bg-blue-700 text-white rounded-xl shadow-2xl mb-12 max-w-3/4 m-auto">
                <h2 className="text-3xl font-extrabold mb-4 flex items-center">
                    <Clock className="w-6 h-6 mr-3" /> Book a Service Appointment
                </h2>
                <p className="mb-6 opacity-80">
                    Ready for expert care? Fill out the details below, and we'll reach out promptly to schedule your service.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Field */}
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-300" />
                        <input
                            type="text"
                            name='name'
                            placeholder="Your Full Name"
                            required
                            className="w-full p-3 pl-10 bg-blue-800 text-white placeholder-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 transition duration-200"
                        />
                    </div>

                    {/* Email Field */}
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-300" />
                        <input
                            type="email"
                            name='email'
                            placeholder="Your Email Address"
                            required
                            className="w-full p-3 pl-10 bg-blue-800 text-white placeholder-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 transition duration-200"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-white text-blue-700 font-bold text-lg rounded-lg shadow-md hover:bg-blue-100 transition duration-200 ease-in-out transform hover:scale-[1.01] active:scale-95"
                    >
                        Book Now
                    </button>
                </form>
            </section>
        </div>
    );
};

export default BookServiceForm;