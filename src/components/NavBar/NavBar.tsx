import React, { useState } from "react";
import { useDarkMode } from "./../../hooks/useDarkMode";

import moon from "./../../assets/moon.svg";
import sun from "./../../assets/sun.svg";


interface AdvancedViewToggleProps {
    isAdvancedView: boolean;
    toggleAdvancedView: () => void;
}

const NavBar: React.FC<AdvancedViewToggleProps> = () => {

    const { isDarkMode, toggleDarkMode } = useDarkMode();
    const [ isAdvancedView, toggleAdvancedView ] = useState(false);

    const toggleView = () => {
        toggleAdvancedView(!isAdvancedView);
    }

    return (
        <div className="flex justify-evenly bg-stone-400 max-w-[1330px]">
            <div className="flex ">
                <p>
                <a className="text-2xl">QR Code Generator </a> by
                <a className="text-2xl underline decoration-indigo-500 decoration-wavy uppercase"> Vi </a> 
                </p>
            </div>
            <div>
                <button
                    onClick={toggleView}
                >
                    {isAdvancedView ? "Normal View" : "Advanced View"}

                </button>
            </div>
        
            <div>
                <button
                    onClick={toggleDarkMode}
                >

                {isDarkMode ? (
                    <img className="h-[50px]" src={moon} alt="Dark Mode" />
                    
                ) : (
                    
                    <img className="h-[50px]" src={sun} alt="Light Mode" />
                    
                )}
                </button>
            </div>
        </div>
    )
};

export default NavBar;
