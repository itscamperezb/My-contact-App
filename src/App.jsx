import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./Cards";
import contacts from "./contact";
function Title(props) {
  return <h1 className="title">My contacts</h1>;
}

function createContact(contact) {
  return (
    <Card
      //esta propiedad key es necesaria al momento de usar un componente (React lo solicita) ya que con este
      // podemos identificar cada uno de los componentes "Card" que usaremos
      key={contact.id}
      //la palabra key es especial ya que no es un palabra prop que se pueda usar para llevarla a otro archivo,
      //  toca coger otra para poder usarla entro archivo. key es especial ya que es solo para que react pueda
      // diferenciar cada uno de los componentes Card
      id={contact.id}
      name={contact.name}
      img={contact.imgUrl}
      tel={contact.tel}
      email={contact.email}
    />
  );
}
function App() {
  return (
    <div id="globalContainer">
      <Title />
      {contacts.map(createContact)}
      {/* <Card
        name={contacts[0].name}
        img={contacts[0].imgUrl}
        tel={contacts[0].tel}
        email={contacts[0].email}
      />

      <Card
        name={contacts[1].name}
        img={contacts[1].imgUrl}
        tel={contacts[1].tel}
        email={contacts[1].email}
      />

      <Card
        name={contacts[2].name}
        img={contacts[2].imgUrl}
        tel={contacts[2].tel}
        email={contacts[2].email}
      /> */}
    </div>
  );
}

export default App;
