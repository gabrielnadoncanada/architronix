import React from "react";
import { IoStarHalf, IoStarSharp, IoStarOutline } from "react-icons/io5";

const Rating = ({ star }) => {
  const starRating = Array.from({ length: 5 }, (elem, index) => {
    let number = index + 0.5;
    return (
      <li key={index}>
        {star >= index + 1 ? (
          <IoStarSharp className="cursor-pointer text-primary-foreground" />
        ) : star >= number ? (
          <IoStarHalf className="cursor-pointer text-primary-foreground" />
        ) : (
          <IoStarOutline className="cursor-pointer text-primary-foreground" />
        )}
      </li>
    );
  });
  return <ul className="flex">{starRating}</ul>;
};

export default Rating;
