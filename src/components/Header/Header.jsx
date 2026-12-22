import React from 'react'
import "./Header.css"
const Header = () => {
    return (
        <div className='header'>
            <div className="flex">
                <span>
                    developer
                </span>
                <div className="logo">
                    <div className="circle">
                       <i className="ri-arrow-right-up-line" aria-hidden="true" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header