

function Destructuring1(props) {
console.log("Props...", props);
let {user, role, active} = props;
  return (
    <div>
      <ul> 
       <li>{user}</li>
       <li>{role}</li>
       <li>{active}</li>
      </ul>
    </div>
  )
}

export default Destructuring1
