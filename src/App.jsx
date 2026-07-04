import { useState } from 'react';

function App(){
  const courses = ['React','Node','Javascript','Python'];

  const [search , setSearch] = useState("");

  const filteredCourses = courses.filter((course)=>
    course.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div style ={{padding :"20px" }}>
      <h1>Coursse Search System</h1>

      <input type="text"
      placeholder = "Search Course"
      value={search}
      onChange = {(e)=> setSearch(e.target.value)}/>
      
      <ul>
        {filteredCourses.map((course , index)=>(
          <li key ={index} >{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;