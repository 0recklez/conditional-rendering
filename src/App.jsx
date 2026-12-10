import AccessMessage from "./AccessMessage";
import Greeting from "./Greeting";
import './App.css';

function App() {
  return (
    
    <main className="container">
      <AccessMessage age={16} />
      <AccessMessage age={20} />

      <Greeting />

    </main>
  );
}

export default App;