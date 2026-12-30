
import "./App.css";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h2>FindIt</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#items">Browse Items</a>
          <a href="#report">Report Item</a>
        </nav>
      </header>

      <main id="home" className="hero">
        <h1>Lost something? Found something?</h1>
        <p>Let's reconnect it!</p>
        <p>FindIt is live — helping lost items find their way home!</p>
        <button>Browse Items</button>
        <button>Report an Item</button>

      </main>
      <ItemList />
      <ItemForm />

    </div>
  );
}

export default App;