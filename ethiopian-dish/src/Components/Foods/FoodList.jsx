import React, { Component } from "react";
import Styles from './Foods.module.css';
export default class FoodList extends Component {
  render() {

const { title, price, img, desc, link} = this.props
    return (
      <>
        <div className={Styles["single-food"]}>
          <div className={Styles["img"]}>
            <img
              src={img}
              alt={title}
            />
          </div>
          <div className={Styles["title-price"]}>
            <h3>{title}</h3>
            <p>${price}</p>
          </div>
          <div className={Styles["food-desc"]}>{desc} {link}</div>
        </div> 
      </>
    )

   
  }
}
