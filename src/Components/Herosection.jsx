export default function Herosection(){
    return(
        <>
           <section id="home"
        className="flex h-screen bg-fixed herosection"
        style={{
          backgroundImage: `url('assets/images/herobanner.jpg')`,
          backgroundSize: `100% 100%`,
        }}
      >
        <div className="relative flex justify-center w-full h-screen p-4 md:items-center top-12 lg:w-1/2">
          <div className="w-[450px] h-fit text-paragraphColor">
            <p className="text-4xl font-paragraphFont ">Welcome to,</p>

            <h1 className="my-5 text-8xl font-mainFontFamily">
              Beef <span className="text-headingColor">Hub</span>
            </h1>
            <p className="font-paragraphFont">
              We serve the finest, juiciest, and most flavorful beef dishes—from
              sizzling steaks to gourmet burgers. Every bite is crafted to
              satisfy your cravings.Join us and elevate your
              dining experience.
             
              <span className="text-headingColor block font-bold text-[1.2rem] my-3 text-center">
                
                Your table is waiting—let’s make every meal memorable!
              </span>
            </p>
            <div className="flex w-full">
              <button className="mx-4 main-button "><span className="flex items-center justify-center">Reservation&nbsp;<ion-icon name="calendar"></ion-icon></span></button>
              <button className="mx-4 secondary-button"><span className="flex items-center justify-center">AboutUs&nbsp;<ion-icon name="bulb"></ion-icon></span></button>
            </div>
          </div>
        </div>
        <div className="w-1/2 h-screen"></div>
      </section>
        
        </>
    )
}