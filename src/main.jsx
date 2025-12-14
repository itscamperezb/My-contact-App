import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

function Card(props) {
  return (
    <div>
      <h1>Los tops</h1>
      <h2>{props.name}</h2>
      <img src={props.img}></img>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <div>
    <Card
      name="Messi"
      img="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg/250px-Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg"
    />

    <Card
      name="Neymar"
      img="https://tribunademinas.com.br/colunas/maistendencias/wp-content/uploads/2025/05/barcelona-desiste-de-neymar.webp"
    />

    <Card
      name="Cristiano"
      img="https://i.pinimg.com/736x/dd/ca/c0/ddcac000197127af854ba0c3ace89baa.jpg"
    />
  </div>
);
