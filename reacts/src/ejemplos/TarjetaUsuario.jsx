import React from "react";
function TarjetaUsuario(props) {
    return ( 
        <div style={{ border: "2px solid black", padding: "10px", margin:"10px"}}>
            <h3>jugador: {props.nombre}</h3>
            <p>juego favorito: {props.juegofavorito}</p>
            </div>
    );    
}
export default TarjetaUsuario;