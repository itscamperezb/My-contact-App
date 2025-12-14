import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function Card(props) {
  return (
    <div id="container">
      <div className="name-image">
        <h2 className="name">{props.name}</h2>
        <img className="image" src={props.img}></img>
      </div>
      <p>{props.tel}</p>
      <p>{props.email}</p>
    </div>
  );
}
function Title(props) {
  return <h1 className="title">My contacts</h1>;
}

function App() {
  return (
    <div id="globalContainer">
      <Title />
      <Card
        name="Messi"
        img="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg/250px-Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg"
        tel="123456"
        email="camilo@gmail.com"
      />

      <Card
        name="Neymar"
        img="https://tribunademinas.com.br/colunas/maistendencias/wp-content/uploads/2025/05/barcelona-desiste-de-neymar.webp"
        tel="123456"
        email="camilo@gmail.com"
      />

      <Card
        name="Cristiano"
        img="https://i.pinimg.com/736x/dd/ca/c0/ddcac000197127af854ba0c3ace89baa.jpg"
        tel="123456"
        email="camilo@gmail.com"
      />
    </div>
  );
}

export default App;
