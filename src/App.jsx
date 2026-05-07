import { useEffect, useState } from "react";
import Child from "./components/Child";

function App() {

  
  const name = "Ananya";
  const age = 18;

  
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>

      
      <h1>Props Example</h1>

      <Child name={name} age={age} />

      <hr />

      
      <h1>Fetching Data From API</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default App;