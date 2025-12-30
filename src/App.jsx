import React, { useEffect } from "react";
import { UseMyNewsContext } from "./context/MyNewsContext";
import Header from "./components/Header";
import Category from "./components/Category";

const App = () => {
  const data = UseMyNewsContext();
  console.log(data.newsApi?.data?.articles);

  useEffect(() => {
    data.newsApiFetch();
  }, []);
  return (
    <div className="">
      <Header />
      <Category />
    </div>
  );
};

export default App;
