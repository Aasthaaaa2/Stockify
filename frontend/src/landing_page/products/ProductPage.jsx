import Hero from "../products/Hero.jsx";
import LeftSection from "../products/LeftSection.jsx";
import RightSection from "../products/RightSection.jsx";
import Universe from "../products/Universe.jsx";

function ProductPage() {
  return ( 
    <>
      <Hero/>
      <LeftSection imageUrl="media/images/kite.png" imgWidth="80%" imgHeight="auto" productName="Kite" productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." tryDemo="" learnMore="" googlePlay="" appStore="" />
      <RightSection imageUrl="media/images/console.png" productName="Console" productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations." learnMore="" />
      <LeftSection imageUrl="media/images/coin.png" imgWidth="80%" imgHeight="auto" productName="Coin" productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices." tryDemo="" learnMore="" googlePlay="" appStore="" />
      <RightSection imageUrl="media/images/kiteconnect.png" productName="Kite Connect API" productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase." learnMore="" />
      <LeftSection imageUrl="media/images/varsity-products-mobile.svg" imgWidth="55%" imgHeight="90%" productName="Varsity mobile" productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go." tryDemo="" learnMore="" googlePlay="" appStore="" />
      <p className="text-muted fs-5 text-center mb-5">Want to know more about our technology stack? Check out the <a href="" style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</p>
      <Universe/>
    </>
   );
}

export default ProductPage;