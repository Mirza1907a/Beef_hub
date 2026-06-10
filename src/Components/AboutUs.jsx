export default function AboutUs(){
    return(
        <>
        
        <div id="about" className="flex h-[120vh] md:h-screen"> 
  <div className="flex flex-col items-center justify-center w-full h-full lg:w-1/2 bg-primaryColor">
    <h1 className="text-center text-7xl text-headingColor font-headingFont">About Us</h1>
    <p className="px-20 my-12 text-2xl text-center text-paragraphColor ">
    Welcome to Beef Hub, your ultimate destination for mouthwatering beef and chicken-based dishes. From juicy burgers to crispy wings, we take pride in serving fresh, flavorful meals crafted with the finest ingredients. At Beef Hub, we’re passionate about delivering a dining experience that satisfies your cravings and leaves you coming back for more.
     </p>
    <p className="px-12 text-2xl text-center text-headingColor">
    &quot;Good food brings people together, and at Beef Hub, every bite tells a story of flavor and passion.&quot;
      </p>
    <div className="flex items-center justify-center w-1/3 my-12">
      <button className="main-button">View More &nbsp;<ion-icon name="bulb"></ion-icon></button>
    </div>
  </div>

  <div
    className="hidden h-full bg-fixed bg-cover lg:w-1/2 lg:flex"
    style={{ backgroundImage: `url('assets/images/aboutus.jpg')` }}
  >
  </div>
</div>

        </>
    )
}