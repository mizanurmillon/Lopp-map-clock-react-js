import { useState } from 'react'
import User from './User'
import Clock from './Clock'

function App() {
  const userData = [
    {
      id: 1,  
      name: 'John Doe',
      age: 30,
      email: 'f6GQ5@example.com'
    },
    {
      id: 2,
      name: 'Jane Smith',
      age: 25,
      email: 'tGd6U@example.com'
    },
    {
      id: 3,
      name: 'Bob Johnson',
      age: 40,
      email: 'L8CtD@example.com'
    },
    {
      id: 4,
      name: 'Alice Brown',
      age: 28,
      email: 'L8CtD@example.com'
    }
  ]

  const [color, setColor] = useState('white');

  return (
    <div>
      <h2>Digital Clock in React Js</h2>
      <select name="" id="" defaultValue={color} onChange={(e) => setColor(e.target.value)}>
        <option value="red" onChange={(e) => setColor(e.target.value)}>Red</option>
        <option value="green" onChange={(e) => setColor(e.target.value)}>Green</option>
        <option value="blue" onChange={(e) => setColor(e.target.value)}>Blue</option>
        <option value="yellow" onChange={(e) => setColor(e.target.value)}>Yellow</option>
        <option value="orange" onChange={(e) => setColor(e.target.value)}>Orange</option>
        <option value="white" onChange={(e) => setColor(e.target.value)}>White</option>
      </select>
      <br />
      <br />
      <Clock color={color} />
      <hr />
      <h2>Loop in JSX With Map Function</h2>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%' }} >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {
            userData.map((user)=> (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
              </tr>
            ))
          }
        </tbody>
      </table>

      <h2>Reuse Component in Loop</h2>

      {
        userData.map((user) => (
          <div key={user.id}>
            <User user={user} />  
          </div>
        ))
      }

    </div>
  )
}

export default App
