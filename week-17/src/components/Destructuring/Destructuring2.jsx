import React, { Component } from 'react';

 class Destructuring2 extends Component {
  render() {
const {id, name, course, group} = this.props;
console.log(this.props);
    return (
      <div>
        <ul>
            <li>{id} {name}</li>
            <li>{course}</li>
            <li>{group}</li>
        </ul>
      </div>
    )
  }
}
export default Destructuring2;