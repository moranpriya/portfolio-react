import { useEffect, useState } from "react";

function Skills() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <section>
      <h2>Skills</h2>

      <div className="skills">
        <span>Python</span>
        <span>C/C++</span>
        <span>JavaScript</span>
        <span>SQL</span>
        <span>Machine Learning</span>
        <span>MySQL</span>
        <span>Java</span>
        <span>HTML/CSS</span>
      </div>

      <br></br>
      <br></br>
      <h3>Users:</h3>
      {users.map(u => <p key={u.id}>{u.name}</p>)}
    </section>
  );
}
export default Skills;