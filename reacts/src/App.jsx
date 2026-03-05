import Saludo from './ejemplos/Saludo'
import MatematicasMagicas from './ejemplos/MatematicasMagicas'
import TarjetaUsuario from './ejemplos/TarjetaUsuario'
import BotonLike from './ejemplos/BotonLike'
import "./App.css";
const App = () => {
  return (
    <div>
      <Saludo/>
      <MatematicasMagicas/>
      <h1>Lista de jugadores</h1>
      <TarjetaUsuario nombre="Lucía" juegoFavorito="Valorant" />
      <TarjetaUsuario nombre="Marcos" juegoFavorito="Minecraft" />
      <TarjetaUsuario nombre="Sofía" juegoFavorito="Elden Ring" />
      <BotonLike/>

    </div>

  )
}



export default App;
