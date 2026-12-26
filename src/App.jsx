import { MotionConfig } from "framer-motion";
import Navbar from "./Layout/Navbar";
import Header from "./Widgets/Header";
import Project from "./Widgets/Project";
import TechStack from "./Widgets/TechStack";
import About from "./Widgets/About";
import Service from "./Widgets/Service";
import Contact from "./Widgets/Contact";
import Footer from "./Layout/footer";
import PageLoader from "./components/PageLoader";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <PageLoader />
      <div className="min-h-screen w-full bg-[var(--white)] text-[var(--black)] overflow-x-clip">
        <Navbar />
        <Header />
        <main>
          <Project />
          <TechStack />
          <About />
          <Service />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
