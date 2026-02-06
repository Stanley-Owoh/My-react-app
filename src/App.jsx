import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx'
import SideBar from './components/Sidebar.jsx'
import Content from './components/Content.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const aboutMySister = {
    name: "Rita",
    age: 16,
    grade: "SS3",
    school: "St Charles Borromeo College",
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header />
      <div className="flex flex-1 w-full pt-16">
        <SideBar className="w-[1100px]" />
        <Content className="flex-1 w-1/4" topic="React" userName="Stanley" age={20} />
      </div>
      <Footer />
      <Greeting id="greeting" name={true} age={true} />
      <FruitList />
      <UserList />
      <PlayButton playText="Play Now" />
      <Article articleTopic="React Components" />
      <DynamicButton isActive={false} />
      <ShoppingList />
      <Bio {...aboutMySister} />
      
</div>
  );
}

function Greeting({ name, age }) {
  return (
    <div>
      <h1>Hi {name && <p>{name} Stanley</p>}!</h1>
      <p>{age ? "What is your name" : "Type in your name"}</p>
    </div>
  );
};

function FruitList() {
  const fruits = ["Apple", "Banana", "Cherry", "Date"];
  return (
    <ul>
    {fruits.map(juice => (
       <li key={juice}>{juice}</li>
       ))}
    </ul>
  );
}

function ShoppingList() {
  const items = [
  { id: 1, name: "Water", category: "Drinkables", cost: "$1 - $5", quantity: 10 },
  { id: 2, name: "Carrots", category: "Vegetables", cost: "$2 - $6", quantity: 15 },
  { id: 3, name: "Jelly", category: "Deserts", cost: "$3 - $8", quantity: 8 },
  { id: 4, name: "Cake", category: "Pastries", cost: "$20 - $35", quantity: 2 },
  { id: 5, name: "Budweiser", category: "Beverages", cost: "$3 - $7", quantity: 100 },
  { id: 6, name: "Nachos", category: "Appetizers", cost: "$3 - $10", quantity: 20 },
];


  const styling = {
    backgroundColor: "gray",
    color: "white",
    padding: "20px",
    margin: "20px",
    height: "fit-content",
    width: "auto",
    display: "flex",
    flexDirection: "row",
    gap: "10px",
    justifyContent: "space-between",
  };
  return(
    <div style={styling}>
      {items.map(shopItems => (
        <div key={shopItems.id}>
          <h3>{shopItems.name}</h3>
          <p>Category: {shopItems.category}</p>
          <p>Cost: {shopItems.cost}</p>
          <p>Quantity: {shopItems.quantity}</p>
        </div>
      ))}
      </div>
  )
}

function UserList() {
  const users = [
    { id: "user-001-employee", name: "Alice", email: "alice@example.com" },
    { id: "user-002-employee", name: "Bob", email: "bob@example.com" },
    { id: "user-003-employee", name: "John", email: "john@example.com" },
  ];
  return (
    <div className="flex flex-row gap-8">
      {users.map((user) => (
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <br></br>
        </div>
      ))}
    </div>
  );
}

function PlayButton({ playText }) {
  const styles = {
    backgroundColor: "blue",
    color: "white",
    padding: "10px",
    width: "300px",
    height: "50px",
    textAlign: "center",
    lineHeight: "30px",
    fontSize: "20px",
    borderRadius: "8px",
    cursor: "pointer",
    margin: "10px auto",

    }

  return (
    <div>
      <p style={styles}>{playText}</p>
    </div>
  )
}

function Article({ articleTopic }) {
  const art = {
    fontSize: "18px",
    lineHeight: "28px",
    textAlign: "center",
    marginTop: "10px",
  }

  return (
    <div style={{backgroundColor: "gray", color: "white", padding: "20px", margin: "20px", height: "100px", width: "auto",}}>
      <p style={art}>Our topic today is {articleTopic}. This component is part of the React tutorial.</p>
      
    </div>
  )
}

function DynamicButton({ isActive }) {
  const buttonStyles = {
    backgroundColor: isActive ? "orange" : "red",
    color: "white",
    padding: "10px 15px",
    border: "none",
    cursor: "pointer",
  };

  return <button style={buttonStyles}>Login</button>;
}

function Bio({ name, age, classNames, school }) {
let bioMessage;

   if( age >= 16) {
    bioMessage = "She is an adult and can wear makeup and wig";
  } else if (age === 15) {
    bioMessage = "She is a teenager and can wear makeup but not wig";
  } else {
    bioMessage = "She is a minor and cannot wear makeup or wig";
  }
  

  return (
    <div style={{backgroundColor: "gray", color: "white", padding: "20px", margin: "20px", height: "fit-content", width: "auto",}}>
      <h1 className="text-center text-4xl font-bold m-10">My Sister's Bio</h1>
      <p className="text-gray-50 text-center">My sister's name is {name}. She is {age} years old and currently in {classNames} at {school}. Also {bioMessage}.</p>
    </div>
  );
}