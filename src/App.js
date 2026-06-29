import Hello from "./Hello";
import Welcome from "./Welcome";
import Footer from "./Footer";
import Header from "./Header";
import Button from "./Button";
import Avatar from "./Avatar";
import Card from "./Card";
import Profile from "./Profile";
import Manu from "./Manu";
import Title from "./Title";
import Price from "./Price";
import Movie from "./Movie";
import Book from "./Book";
import City from "./City";
import Country from "./Country";
import User from "./User";
import Car from "./Car";
import Phone from "./Phone";


let user = {
  name: 'Aliya',
  age: 21
}

let car  = {
  brand: 'Toyota',
  year: 2020
}

let phone = {
  model: 'IPhone 17 pro max',
  price: 120000
}

function App() {
  return (
    <div className="App">
      <Header/>
      <hr/>
      <Hello name = "Привет, Алекс!"/>
      <hr/>
      <Welcome/>
      <hr/>
      <Avatar src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZPTa23nA76wRhDchggPCZBYmhwFcd9vHzFrXpktk5c-MrMydx32F8p8LT&s=10"/>
      <hr/>
      <Movie name = "Shrek"/>
      <hr/>
      <Book title = "Менин гениалдуу балам"/>
      <hr/>
      <Profile name = "Nursultan" age = "18"/>
      <hr/>
      <User name = {user.name} age = {user.age}/>
      <hr/>
      <Car brand = {car.brand} year = {car.year}/>
      <hr/>
      <Card/>
      <hr/>
      <Phone model = {phone.model} price = {phone.price}/>
      <hr/>
      <Title title = "Входные параметры (свойства) компонента, которые передаются в него сверху от родителя для настройки и отображения данных."/>
      <hr/>
      <Button text = "click me"/>
      <hr/>
      <Manu/>
      <hr/>
      <Price price = "12 000"/>
      <hr/>
      <City city = "Bishkek"/>
      <hr/>
      <Country country = "Kyrgyzstan"/>
      <hr/>
      <Footer/>
    </div>
  );
}

export default App;
