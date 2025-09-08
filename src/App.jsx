import React from "react";
import LinkedList from "./components/Linkedlist.jsx";


import ShortenerForm from "./components/shortenerform.jsx";
import Home from "./pages/home.jsx"
import Redirect from "./pages/redirect";


function App() {
  return (
    <>
      <LinkedList></LinkedList>
      <ShortenerForm />
      <Home></Home>
      <Redirect></Redirect>
    </>
  );
}

export default App;
