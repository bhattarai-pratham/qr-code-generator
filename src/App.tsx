import { Route, Routes } from "react-router-dom";
import { Homepage, Testing } from "./pages";



const App: React.FC = () => {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Homepage />}></Route>
          <Route path="testing" element={<Testing />}></Route>
        </Routes>
    </div>
  );
};

export default App;
