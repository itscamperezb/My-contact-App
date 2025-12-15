import React from "react";
import Avatar from "./Avatar";
import Detail from "./Detail";
function Card(props) {
  return (
    <div id="container">
      <div className="name-image">
        <p>{props.id}</p>
        <h2 className="name">{props.name}</h2>
        {/* //el img={props.img} no es mas que inventarme una propiedad
      //  para ese componente y asi porder isar esa palabra en el otro archivo donde esta Detail.
      // recuerda usar la extención de Chrome React Dev tolls */}
        <Avatar img={props.img} />
      </div>
      {/* //el detailInfo no es mas que inventarme una propiedad
      //  para ese componente y asi porder isar esa palabra en el otro archivo donde esta Detail.
      // recuerda usar la extención de Chrome React Dev tolls */}
      <Detail detailInfo={props.tel} />
      <Detail detailInfo={props.email} />
    </div>
  );
}

export default Card;
