import React, { Component } from 'react'
import Foods from "./Foods.json";
import FoodList from '../Foods/FoodList';
export default class Menu extends Component {
  render() {
 return (
      <>
        {Foods?.map((food) => {
          return <FoodList  key={food.id} title={food.title} img={food.img} price={food.price} link={food.link} />;
        })}
      </>
    );
}
}