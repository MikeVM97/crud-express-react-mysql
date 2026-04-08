import { Routes, Route } from "react-router-dom";
import RoutesCrud from "./RoutesCrud";
import Insert from "./Insert";
import Update from "./Update";
import Delete from "./Delete";

export default function Crud() {
  return (
    <Routes>
      <Route path="/" element={<RoutesCrud />} >
      <Route path="insert" element={<Insert />} />
      <Route path="update" element={<Update />} />
      <Route path="delete" element={<Delete />} />
      </Route>
    </Routes>
  );
}