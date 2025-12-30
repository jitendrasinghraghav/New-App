import { createContext, useContext, useState } from "react";
import api from "../config/axios";

const MyNewsContext = createContext();

const MyNewsContextProvider = ({ children }) => {
  const [newsApi, setNewsApi] = useState([]);
  const newsApiFetch = async () => {
    const res = await api.get(
      "https://newsapi.org/v2/everything?q=india&apiKey=6bd7d54563274e199a8e45a718851bf5"
    );
    // setNewsApi(res);
    return res;
  };
  const value = {
    newsApi,
    setNewsApi,
    newsApiFetch,
  };
  return (
    <MyNewsContext.Provider value={value}>{children}</MyNewsContext.Provider>
  );
};

const UseMyNewsContext = () => {
  return useContext(MyNewsContext);
};

export { MyNewsContextProvider, UseMyNewsContext };

// 6bd7d54563274e199a8e45a718851bf5
