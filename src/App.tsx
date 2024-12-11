import { Route, Routes } from "react-router-dom";
import { Homepage } from "./pages";



const App: React.FC = () => {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Homepage />}></Route>
        </Routes>
    </div>
  );
};

export default App;
