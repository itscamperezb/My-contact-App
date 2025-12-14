import React from "react";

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

export default Card;
