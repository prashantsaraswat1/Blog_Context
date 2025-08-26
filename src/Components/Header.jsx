import React from 'react'

const Header = () => {
  return (
        <div className='fixed top-0 inset-x-0 w-full text-center border-b-2 border-gray-300 shadow-md bg-white py-4'>
            
            {/* Here we apply a CSS property :- Fixed which help when we scrool our page header section is fixed at its place and do not move. */}

            <header>

                <h1 className='font-bold text-3xl uppercase text-center'>
                    Website Blogs
                </h1>

            </header>

        </div>

    )

}

export default Header