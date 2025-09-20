import { Background } from "../utilis/URL";
import Header from "./Header";
import Form from "./Form";
import { useState } from "react";

const Login = () => {

  return (
    <div className="body">
      <Header />
      <Form/>
      <div>
        <img src={Background} alt="background" className="sm:h-[100vh] md:h-[100vh]"/>
      </div>
       
    </div>
  );
};
export default Login;
