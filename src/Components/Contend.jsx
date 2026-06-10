export default function Contend() {
  return (
    <>
      <div id="products" className="flex  flex-wrap text-center lg:h-[100vh] h-[140vh] bg-primaryColor text-paragraphColor font-headingFont">
        <h1 className="w-full text-6xl">Most Popular Stuff</h1>

        <div className="flex  relative lg:bottom-20  top-[10vh] items-center justify-center w-full h-[70vh] lg:h-full lg:w-1/2">
          <div
            className="w-full h-full BackgroundImageHandler md:h-3/5 md:w-2/3"
            style={{ backgroundImage: `url('assets/images/ClassicCheeseburgerDeluxe.jpg')` }}
          ></div>
        </div>
        <div className="w-full lg:mt-56 lg:w-1/2">
          <p className="font-paragraphFont text-headingColor">
            Savor the Taste of Perfection
          </p>
          <h1 className="my-4 text-6xl">Classic Cheeseburger Deluxe</h1>
          <div className="flex items-center justify-center">
            <p className="w-5/6 mb-3 text-2xl">
              Our Classic Cheeseburger Deluxe is crafted with 100% premium beef,
              melted cheese, and fresh toppings, all packed into a toasted bun.
              Enjoy the ultimate burger experience with every bite.
            </p>
          </div>
          <div className="flex px-3">
            <button className="flex items-center justify-center mx-4 main-button">
              Order Now&nbsp;<ion-icon name="bicycle"></ion-icon>
            </button>
            <button className="flex items-center justify-center secondary-button">
              View Ingredients&nbsp; <ion-icon name="receipt"></ion-icon>
            </button>
          </div>
        </div>
      </div>

      <div className=" flex flex-wrap text-center lg:h-[100vh] h-[140vh] bg-primaryColor text-paragraphColor font-headingFont">
      <div className="flex  lg:hidden relative lg:bottom-20 top-[20vh] items-center justify-center w-full h-[70vh] lg:h-full lg:w-1/2">
          <div
            className="w-full h-full BackgroundImageHandler md:h-3/5 md:w-2/3"
            style={{ backgroundImage: `url('assets/images/BeefStroganoff.jpg')` }}
          ></div>
        </div>

        <div className="w-full lg:mt-56 lg:w-1/2">
          <p className="font-paragraphFont text-headingColor">
            A Culinary Masterpiece
          </p>
          <h1 className="my-4 text-6xl">Beef Spaghetti Delight</h1>
          <div className="flex items-center justify-center">
            <p className="w-5/6 mb-3 text-2xl">
              Our Beef Spaghetti Delight is a symphony of flavors. Tender,
              savory ground beef is simmered in a rich tomato sauce, then tossed
              with al dente spaghetti. Topped with a generous sprinkle of
              Parmesan cheese, this dish is a true comfort food classic.
            </p>
          </div>
          <div className="flex px-3">
            <button className="flex items-center justify-center mx-4 main-button">
              Order Now&nbsp;<ion-icon name="bicycle"></ion-icon>
            </button>
            <button className="flex items-center justify-center secondary-button">
              View Ingredients&nbsp; <ion-icon name="receipt"></ion-icon>
            </button>
          </div>
        </div>

        <div className="lg:flex hidden relative lg:bottom-20 items-center top-[10vh] justify-center w-full h-[70vh] lg:h-full lg:w-1/2">
          <div
            className="w-full h-full BackgroundImageHandler md:h-3/5 md:w-2/3"
            style={{ backgroundImage: `url('assets/images/BeefSpaghettiDelight.jpg')` }}
          ></div>
        </div>
      </div>

      <div className="flex flex-wrap text-center lg:h-[100vh] h-[140vh] bg-primaryColor text-paragraphColor font-headingFont">
        <div className="flex relative lg:bottom-20 items-center justify-center w-full h-[70vh] lg:h-full lg:w-1/2  top-[10vh] ">
          <div
            className="w-full h-full BackgroundImageHandler md:h-3/5 md:w-2/3"
            style={{ backgroundImage: `url('assets/images/BeefStroganoff.jpg')` }}
          ></div>
        </div>

        <div className="w-full lg:mt-56 lg:w-1/2">
          <p className="font-paragraphFont text-headingColor">
            A Rich and Creamy Russian Classic
          </p>
          <h1 className="my-4 text-6xl">Beef Stroganoff</h1>
          <div className="flex items-center justify-center">
            <p className="w-5/6 mb-3 text-2xl">
              A classic Russian dish, Beef Stroganoff is a rich and flavorful
              stew made with tender beef, mushrooms, and a creamy sauce. It&apos;s a
              hearty and satisfying meal that&apos;s perfect for a cold winter night.
            </p>
          </div>
          <div className="flex px-3">
            <button className="flex items-center justify-center mx-4 main-button">
              Order Now&nbsp;<ion-icon name="bicycle"></ion-icon>
            </button>
            <button className="flex items-center justify-center secondary-button">
              View Ingredients&nbsp; <ion-icon name="receipt"></ion-icon>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
