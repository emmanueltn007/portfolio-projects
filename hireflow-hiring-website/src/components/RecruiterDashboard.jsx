function RecruiterDashboard() {
    return (
        <section className="grid grid-cols-4 h-screen">
            <div className="col-span-1 bg-blue-200">
                <h2 className="text-xl text-gray-600">Dashboard</h2>

                <ul className="flex flex-col gap-2">
                    <li className="border-b border-b-gray-600 pb-2 cursor-pointer">Item-1</li>
                    
                </ul>
            </div>
            <div className="col-span-3 bg-blue-400"></div>
        </section>
    );
}

export default RecruiterDashboard