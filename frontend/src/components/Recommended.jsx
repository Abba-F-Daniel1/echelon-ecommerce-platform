import React from 'react'
import HandpickedCard from "../components/common/card/HandpickedCard";
import Button from "../components/common/button/Button";
import { useHandpicked } from "../hooks/useHandpicked";

const Recommended = () => {
    const handpickedItems = useHandpicked();

  return (
    <div className="bg-white w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {handpickedItems.map((item) => (
          <HandpickedCard key={item.id} item={item} />
        ))}
      </div>
      <div className="text-center mt-8">
        <Button
          label="View All"
          onClick={() => console.log("View all handpicked items clicked")}
        />
      </div>
    </div>
  )
}

export default Recommended
