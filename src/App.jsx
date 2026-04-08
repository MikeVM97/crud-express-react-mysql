import { Routes, Route } from "react-router-dom"
import FilterList from "./components/FilterList"
import RoutesApp from "./components/RoutesApp"
import Crud from "./components/Crud"
import "./App.css";

export default function App() {
  return (
    <>
      <h1 className="title-db">CASA DE LA LIMPIEZA MAYTA</h1>

      <Routes>
        <Route path="/" element={<RoutesApp />} >
        <Route path="database" element={<FilterList />} />
        <Route path="admin/*" element={<Crud />} />
        </Route>
      </Routes>
      
    </>
  );
}


