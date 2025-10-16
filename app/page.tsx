import { Metadata } from "next";
import Home  from './Impl'

export const metadata: Metadata = {
  title: "Share project dialog",
  description: "demo by @DilumSanjaya",
};



export default function Page(){
  return <Home/>
}