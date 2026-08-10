import { ToastContainer } from "react-toastify";
import RoutesComponent from "./routes/RouteComponent";
import { useRef } from 'react'

function App() {
  const contentRef = useRef(null);
  return (
    <div ref={contentRef} className="App">
      <RoutesComponent />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />
    </div>
  );
}

export default App;