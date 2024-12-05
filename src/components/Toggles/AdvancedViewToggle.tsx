import React from "react";

interface AdvancedViewToggleProps {
    isAdvancedView: boolean;
    toggleAdvancedView: () => void;
};

const AdvancedViewToggle: React.FC<AdvancedViewToggleProps> = ({ isAdvancedView, toggleAdvancedView}) => {

    return(
    <button
            onClick={toggleAdvancedView}
            className=" bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700 transition z-10"
          >
            {isAdvancedView ? "Normal View" : "Advanced View"}
          </button>

    );
};

export default AdvancedViewToggle;