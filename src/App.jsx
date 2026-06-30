import React from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Services from "./components/Pages/Services";
import Login from "./components/Pages/Login";
import Contact from "./components/Pages/Contact";
import SliderClassic from "./components/Pages/SliderClassic";

import Alumini from "./components/Pages/Alumini";
import About from "./components/Pages/About";
import Newsroom from "./components/Pages/Newsroom";
import SingleNews from "./components/Pages/SingleNews";
import Docs1 from "./components/Pages/Docs1";
import Docs2 from "./components/Pages/Docs2";
import Colors from "./components/Pages/Colors";
import Buttons from "./components/Pages/Buttons";
import Grids from "./components/Pages/Grids";
import Purchase from "./components/Pages/Purchase";
import StaticHeader from "./components/Pages/StaticHeader";
import Registration from "./components/Pages/Registration";

const App = () => {
  return (
    <BrowserRouter>
      <>
        <Navbar />
        <Routes>
          {/* home route */}
          <Route path="/" element={<Home />} />
          <Route path="/slider header" element={<SliderClassic />} />
          <Route path="/static header" element={<StaticHeader />}></Route>

          {/* pages route */}
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about me" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/alumini" element={<Alumini />}></Route>
          <Route path="/newsroom" element={<Newsroom />}></Route>
          <Route path="/singlenews" element={<SingleNews />}></Route>
          <Route path="/registration" element={<Registration />}></Route>
          {/* docs route */}
          <Route path="/docs2" element={<Docs2 />}></Route>
          <Route path="/docs1" element={<Docs1 />}></Route>
          {/* element docs */}
          <Route path="/colors" element={<Colors />}></Route>
          <Route path="/buttons" element={<Buttons />}></Route>
          <Route path="/grids" element={<Grids />}></Route>
          {/* purchase route */}
          <Route path="/purchase" element={<Purchase />}></Route>
        </Routes>
      </>
    </BrowserRouter>
  );
};

export default App;
