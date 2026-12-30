
import Destructuring1 from './components/Destructuring/Destructuring1';
import Students from './components/DB/students.json';
import Destructuring2 from './components/Destructuring/Destructuring2';

function App() {
 

  return ( 
    <>

     <Destructuring1  user="Amele" role="Admin" active="true"/>
    {/* {Students.map(function(student){
  <Destructuring2  key={student.id} name={student.name} course={student.course} group={student.group}/>
})} */}
  {Students.map((student)=>{
return(
  <Destructuring2  key={student.id} name={student.name} course={student.course} group={student.group}/>
);
})}
     
    </>
  )
}

export default App
