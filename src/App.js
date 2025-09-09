import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Display from './Display';
import Person from './Person';
import Sample from './Sample';
import Menu from './Menu';
import PageNotFound from './PageNotFound';

function App() {
  return (
    <div>
      <BrowserRouter>
      <h2>Routing</h2>
     <Link to='/dis'>Display</Link> &nbsp;&nbsp;&nbsp;&nbsp;
     <Link to='/person'>Person</Link>&nbsp;&nbsp;&nbsp;
     <Link to='/sam'>Sample</Link>&nbsp;&nbsp;&nbsp;
     <Link to='/mn'>Menu</Link>&nbsp;&nbsp;&nbsp;

<Routes>
<Route path='/dis' element={<Display></Display>}></Route>
<Route path='/person' element={<Person></Person>}></Route>
<Route path='/sam' element={<Sample></Sample>}></Route>
<Route path='/mn' element={<Menu></Menu>}></Route>
<Route path='/*' element={<PageNotFound></PageNotFound>}></Route>
</Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
