import React from 'react'

const Navbar = () => {
    return (
        <nav className='min-h-[5vh] py-3 md:py-0 flex flex-col sm:flex-row justify-around items-center gap-3 sm:gap-0'>
            <h2 className='font-bold text-xl sm:text-2xl'>To Do Manager</h2>
            <ul className='flex flex-wrap justify-center gap-4 sm:gap-6 font-semibold text-base sm:text-lg'>
                <li className='hover:font-bold cursor-pointer'>Home</li>
                <li className='hover:font-bold cursor-pointer'>Your Progress</li>
                <li className='hover:font-bold cursor-pointer'>Contact Us</li>
            </ul>
        </nav>
    )
}

export default Navbar
