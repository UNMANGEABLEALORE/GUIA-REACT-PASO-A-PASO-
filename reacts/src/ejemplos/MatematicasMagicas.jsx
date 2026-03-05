import React from "react";

function MatematicasMagicas () {
    const nombre ="Alex";
    const edad = 17;
    const añoNacimiento = 2024 - edad;

return (
        <div className="tarjeta">
            <h2>Perfil de {nombre} </h2>
            <p>Si tiene {edad}años,naciste aproximadamente en {añoNacimiento}.</p>
            <p>¿Cuanto es 5 por 5 ¡ Es {5 * 5}!</p>
        </div>
    );
}
export default MatematicasMagicas;