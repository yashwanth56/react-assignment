import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Progress from "./components/Progress";
import Services from "./components/Services";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Progress />
      <Services />
    </>
  );
}

export default App;