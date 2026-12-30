import React, { Component } from 'react';
import Styles from './Header.module.css';

export default class Header extends Component {
  render() {
    return (
      <>
       <header className={Styles["title"]}>
        <h1>Evangadi Menu</h1>
        <div></div>
      </header> 
      </>
    )
  }
}
