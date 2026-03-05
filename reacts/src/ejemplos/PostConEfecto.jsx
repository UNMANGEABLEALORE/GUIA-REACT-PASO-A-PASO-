import { useState, useEffect } from "react";

function PostConEfecto() {
const [mensajes, setMensajes] = useState(0);

    useEffect(() => {
    document.title = `Tienes ${mensajes} mensajes nuevos`;
    }, [mensajes]);

    return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
    <h2>Bandeja de Entrada</h2>

    <p>Mensajes sin leer: {mensajes}</p>

    <button
        onClick={() => setMensajes(mensajes + 1)}
        style={{ fontSize: "18px", padding: "8px" }}
    >
        Recibir nuevo mensaje
    </button>
    </div>
);
}

export default PostConEfecto;