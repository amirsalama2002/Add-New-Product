import React, { useState, useEffect } from 'react';

const Home = () => {
    const [state, setState] = useState([]);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/home')
            .then(response => response.json())
            .then(data => setState(Array.isArray(data) ? data : data.data))
    }, []);

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Homes List ?</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {state.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white shadow-md rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-shadow"
                    >
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                        <p className="text-gray-600 mb-1"><span className="font-medium">Email:</span> {item.email}</p>
                        <p className="text-gray-600 mb-1"><span className="font-medium">Phone:</span> {item.phone}</p>
                        <p className="text-gray-600"><span className="font-medium">Price:</span> ${item.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
