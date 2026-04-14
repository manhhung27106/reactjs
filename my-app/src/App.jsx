import "./style.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/Product";
import Counter from "./components/Counter";
import Controlled from "./components/Controlled";
import Uncontrolled from "./components/Uncontrolled";
import List from "./components/List";
import Todo from "./components/Todo";

export default function App() {
  return (
    <>
      <Header />

      <div className="container">
        <ProductList />
        <Counter />
        <Controlled />
        <Uncontrolled />
        <List />
        <Todo />
      </div>

      <Footer />
    </>
  );
}