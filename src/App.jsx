import React from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Main from "./components/sidebar/main/Main";
import ContextProvider from "./context/context";


const App = () => {
  return (
    <ContextProvider>   {/* 👈 wrap karna zaroori hai */}
      <Sidebar />
      <Main />
    </ContextProvider>
  );
};

export default App;
