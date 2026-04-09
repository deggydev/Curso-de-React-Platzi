
import Contador from "./components/Contador";
import ToggleButton from "./components/ToggleButton";
import NameForm from "./components/NameForm";
import CounterWithEffect from "./components/CounterWithEffect";
import Card from "./components/card/Card";
import StaticComponent from "./components/StaticComponent/StaticComponenet";
import UserList from "./components/user-list/UserList";

function App() {

  return (
   <> 
   <Contador />
   <ToggleButton />
   <p>Formulario</p>
   <NameForm />
   <p>Contador con Effect</p>
   <CounterWithEffect />
   <p>Card</p>
   <Card />
   <p>Static Component</p>
   <StaticComponent />
   <p>User List</p>
   <UserList />
   </>
   )
}

export default App
