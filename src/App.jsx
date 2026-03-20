import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("$100 StartUp");
  const [year, setYear] = useState(2010);
  const [rating, setRating] = useState("5 starts");


  const changeRating = () => {
    setRating("10 stars");
  };

  return (
    <div className="App">
      <p>{title}</p>
      <p>{year}</p>
      <p>{rating}</p>
      <button onClick={changeRating}>Click here</button>
    </div>
  );
} 

/*
function App() {
  const [book, setBook] = useState({
    title: "$100 StartUp",
    author: "Chris Guillebaut",
    year: 2010,
    rating: "3 starts",
  });

  const changeRating = () => {
    setBook({ ...book, rating: "5 stars" }); //сохраняем информацию что уже была выше и меняем только rating с 3 на 5, а вся остальная информация остается как и было. Этого нам помогла добиться перед rating поставить три точки
  };
  return (
    <div className="App">
      <h2>{book.title}</h2>
      <h2>{book.author}</h2>
      <h2>{book.year}</h2>
      <h2>{book.rating}</h2>
      <button onClick={changeRating}>Click here</button>
    </div>
  );
}
  */

export default App;
