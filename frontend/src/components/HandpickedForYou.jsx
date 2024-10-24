import React from "react";
import HandpickedCard from "../components/common/card/HandpickedCard";
import Button from "../components/common/button/Button";
import { useHandpicked } from "../hooks/useHandpicked";

const HandpickedForYou = () => {
  const handpickedItems = useHandpicked();

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="font-montserrat font-normal text-3xl uppercase text-background text-center mb-8">
        Handpicked For You
      </h2>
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
    </section>
  );
};

export default HandpickedForYou;
