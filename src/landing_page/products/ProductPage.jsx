import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RighSection from "./RightSection";
import Univers from "./Univers";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/media/images/kite.png"
        productName="Kite"
        productDisc="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore=""
      />
      <RighSection
        imageUrl="/media/images/console.png"
        productName="Console"
        productDisc="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore=""
      />
      <LeftSection
        imageURL="/media/images/coin.png"
        productName="Coin"
        productDisc="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        learnMore=""
      />
      <RighSection
        imageUrl="/media/images/kiteconnect.png"
        productName="Kite Connect API"
        productDisc="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore=""
      />
      <LeftSection
        imageURL="/media/images/varsity.png"
        productName="Varsity mobile"
        productDisc="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        learnMore=""
      />
      <Univers />
    </>
  );
}

export default ProductPage;
