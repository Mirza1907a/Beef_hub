export default function Footer() {
  return (
    <>
      <div className="flex p-4  min-h-[50vh] max-h-full flex-wrap bg-primaryColor text-paragraphColor">
        <div className="w-full md:w-2/4 lg:w-2/6">
          <h1 className="text-6xl font-bold font-mainFontFamily">
            Beef <span className="text-headingColor">Hub</span>
          </h1>
          <p className="my-4 font-paragraphFont">
            At beef Hub, we&apos;re passionate about bringing you the best beef
            dishes, crafted with care and served with a side of awesome vibes.
            Our menu features a selection of mouthwatering options, from classic
            favorites to exciting new creations, all made with the highest
            quality ingredients.
          </p>
        </div>
        <div className="w-full text-center md:w-2/4 lg:w-1/6">
          <h1 className="text-4xl ">Quick Links</h1>

          <ul>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              <a href="">Home</a>
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              <a href="">About</a>
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              <a href="">Contact</a>
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              <a href="">Footer</a>
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              <a href="">Information</a>
            </li>
          </ul>
        </div>
        <div className="w-full text-center md:w-2/4 lg:w-1/6">
          <h1 className="text-4xl">Our Products</h1>
          <ul>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              Beef Burger
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              Beef Pizza
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              Fries
            </li>
            <li className="my-3 text-2xl hover:text-headingColor hover:underline">
              Beverages
            </li>
          </ul>
        </div>
        <div className="w-full text-center md:w-2/4 lg:w-2/6">
          <h1 className="text-4xl text-paragraphColor">Social Icons</h1>
          <div className="flex flex-wrap justify-around mt-4">
            <div className="px-4 py-2 text-3xl font-bold duration-300 text-paragraphColor hover:text-headingColor">
              <ion-icon name="logo-instagram"></ion-icon>
            </div>
            <div className="px-4 py-2 text-3xl font-bold duration-300 text-paragraphColor hover:text-headingColor">
              <ion-icon name="logo-youtube"></ion-icon>
            </div>
            <div className="px-4 py-2 text-3xl font-bold duration-300 text-paragraphColor hover:text-headingColor">
              <ion-icon name="logo-twitter"></ion-icon>
            </div>
            <div className="px-4 py-2 text-3xl font-bold duration-300 text-paragraphColor hover:text-headingColor">
              <ion-icon name="logo-reddit"></ion-icon>
            </div>
       
          </div>
          <div className="my-8">
                <h1 className="text-4xl">Our News Letter</h1>
                <div className="flex justify-center">
                <input type="text" className="px-4 py-2 mt-4 bg-transparent border-b outline-none border-paragraphColor" placeholder="Search here..." />
                <div className="w-fit">
                <button className="flex items-center justify-center mx-3 mt-4 main-button">Subscribe&nbsp;<ion-icon name="navigate"></ion-icon></button>
                </div>
                </div>
            </div>
        </div>
              <div className="flex items-end justify-center w-full ">
           <div className="w-full p-4 text-center border-t border-headingColor ">
           <p className="text-headingColor">Copyright&#169; 2024 by Muhammad Shawaiz</p>
           </div>
        </div>
        
      </div>

    </>
  );
}
