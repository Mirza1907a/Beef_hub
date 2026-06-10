export default function Information() {
  return (
    <>
      <div className="flex max-h-fit min-h-[150vh] md:h-screen ">
        <div
          className="hidden h-full bg-fixed bg-cover lg:w-1/2 lg:flex "
          style={{ backgroundImage: `url('assets/images/product6.jpg')` }}
        ></div>
  <div className="flex flex-col items-center justify-center w-full h-full bg-cover text-paragraphColor lg:w-1/2 bg-primaryColor ">
          <div className="w-2/3">
            <p className="text-2xl text-headingColor font-paragraphFont">
            The Perfect Pair
            </p>
            <h1 className="my-4 text-6xl font-headingFont ">Fries & Wings Combo</h1>
            <p className="text-[1.2rem] font-paragraphFont">
            Why choose when you can have both? Our Fries & Wings Combo is the ultimate duo, combining crispy golden fries with your favorite wings. Whether you love them spicy, tangy, or classic, this combo is designed to satisfy every craving. Click “Edit Text” or double-click to customize your content and make it unique to your brand. It&apos;s a great way to showcase your signature flavors and leave your customers wanting more.

            </p>
      

            <div className="flex items-center justify-center w-1/2 mt-4">
              <button className="main-button">
                View Menu <ion-icon name="newspaper"></ion-icon>
              </button>
            </div>
          </div>
        </div>
      
      </div>

      <div className="flex h-[80vh] lg:h-screen ">
      <div className="flex flex-col items-center justify-center w-full h-full bg-cover text-paragraphColor lg:w-1/2 bg-primaryColor ">
          <div className="w-2/3">
            <p className="text-2xl text-headingColor font-paragraphFont">
              Our Fan&apos;s Favorite
            </p>
            <h1 className="my-4 text-6xl font-headingFont ">Classic Beef Burger</h1>
            <p className="text-[1.2rem] font-paragraphFont">
            Sink your teeth into our Classic Beef Burger, crafted with a perfectly seasoned, juicy beef patty, fresh veggies, and our signature sauces, all tucked into a soft, toasted bun. It&apos;s a timeless favorite that never goes out of style. Double-click to add your personal touch or share the story behind your signature burger. It&apos;s the perfect way to show why your burgers stand out from the rest.
            </p>

            <div className="flex items-center justify-center w-1/2 mt-4">
              <button className="main-button">
                View Menu <ion-icon name="newspaper"></ion-icon>
              </button>
            </div>
          </div>
        </div>
        <div
          className="hidden h-full bg-fixed bg-cover lg:w-1/2 lg:flex "
          style={{ backgroundImage: `url('assets/images/product6.jpg')` }}
        ></div>
      </div>
    </>
  );
}
