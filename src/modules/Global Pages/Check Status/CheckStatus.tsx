
import Footer from "../../../common/widgets/Footer/Footer";
import GlobalNavbar from "../../../common/widgets/GlobalNavbar/GlobalNavbar";
import About from "./particals/About";
import Calculator from "./particals/Calculator";
import Features from "./particals/Features";
import Hero from "./particals/Hero";
import QuoteForm from "./particals/QuoteForm";

import Services from "./particals/Services";
import Tracking from "./particals/Tracking";


const CheckStatus = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <GlobalNavbar />
      <Hero />
      <Services />
      <Calculator />
      <Features />
      <About />
      <QuoteForm/>
      <Footer />
    </div>
  );
};

export default CheckStatus;
