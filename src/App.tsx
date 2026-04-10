
import Contador from "./components/Contador";
import ToggleButton from "./components/ToggleButton";
import NameForm from "./components/NameForm";
import CounterWithEffect from "./components/CounterWithEffect";
import Card from "./components/card/Card";
import StaticComponent from "./components/StaticComponent/StaticComponenet";
import UserList from "./components/user-list/UserList";
import SearchPosts from "./components/search-posts/SearchPosts";
import Counter from "./components/estado-complejo/Counter";
import { useState, createContext, useContext } from "react";
import CounterWithCustomHook from "./components/counter-with-cuatom/CounterWithCustomHook";
import CounterWithReactMemo from "./components/counter-with-react-memo/CounterWithReactMemo";

const ThemeContext = createContext();

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => prevTheme === "light" ? "dark" : "light");
  }
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
      }}
    >
      Toggle Theme
    </button>
  );
}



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
    <p>Search Posts</p>
    <SearchPosts />


    <p>Counter 2</p>
    <Counter />

    <p>Theme Provider</p>
    <ThemeProvider>
      <ThemeButton />
    </ThemeProvider>

    <p>Counter with custom hook</p>
    <CounterWithCustomHook />

    <p>Counter with React Memo</p>
    <CounterWithReactMemo />

   </>


   

   )
}

export default App
