export default function Modal(){
    return(
   <>

{/* *Search Modal */}
<dialog id="Search_Icon_Modal" className="w-full px-12 py-6 rounded-md md:w-1/3 modal bg-primaryColor/50 backdrop-blur-sm ">
    <div className="modal-box">
      <form method="dialog">
        <button className="absolute text-2xl duration-300 outline-none btn btn-sm text-secondaryColor hover:text-headingColor btn-ghost right-4 top-2">✕</button>

      </form>
      <h1 className="text-4xl font-mainFontFamily text-paragraphColor">Beef <span className="text-headingColor">Hub</span></h1>
      <div className="my-12">
        <input type="text" placeholder="Search Here..." className="w-full px-2 py-4 rounded-md outline-none font-headingFont text-paragraphColor bg-mutedColor bg-primaryTwo"/>
      </div>
      <div className="text-end">
        <button className="main-button">Search</button>
      </div>
    </div>
  </dialog>

{/* Login Modal */}
  <dialog id="User_Icon_Modal" className="w-full px-12 py-6 rounded-md md:w-1/3 modal bg-primaryColor/50 backdrop-blur-sm ">
    <div className="modal-box">
      <form method="dialog">
        <button className="absolute text-2xl duration-300 outline-none btn btn-sm text-secondaryColor hover:text-headingColor btn-ghost right-4 top-2">✕</button>

      </form>
      <h1 className="text-4xl font-mainFontFamily text-paragraphColor">beef <span className="text-headingColor">Hub</span></h1>
      <div className="my-12">

      <form action="">
        <p className="mb-4 text-paragraphColor font-paragraphFont ">If you already have an account?<span className="font-bold text-secondaryColor">&nbsp; Kindly LogIn</span></p>
        <input className="w-full px-4 py-2 my-2 rounded-sm outline-none bg-mutedColor text-paragraphColor" type="email" placeholder="Enter Your Email*" />
        <input className="w-full px-4 py-2 my-2 rounded-sm outline-none bg-mutedColor text-paragraphColor" type="password" placeholder="Enter Your Password*" />
        <div className="flex items-center justify-between mt-3 text-paragraphColor font-paragraphFont">
         <div className=""> <input type="checkbox" />&nbsp;<span>Remember me</span></div>
         <a href="" className="hover:underline text-secondaryColor">Forget Password?</a>
        </div>
        <button className="text-[1.5rem] mt-3 font-headingFont main-button">Login</button>
      </form>
      <p className="mt-4 text-center text-paragraphColor">Don&apos;t have an account? <span className="relative text-2xl font-bold text-secondaryColor hover:text-headingColor top-1"><ion-icon name="person"
                  onclick="Register_span_Modal.showModal()"
                  
                  ></ion-icon></span></p>


      </div>
  
    </div>
  </dialog>



  {/* Register Modal */}
  <dialog id="Register_span_Modal" className="w-full px-12 py-6 rounded-md md:w-1/3 modal bg-primaryColor">
    <div className="modal-box">
      <form method="dialog">
        <button className="absolute text-2xl duration-300 outline-none btn btn-sm text-secondaryColor hover:text-headingColor btn-ghost right-4 top-2">✕</button>

      </form>
      <h1 className="text-4xl font-mainFontFamily text-paragraphColor">Beef <span className="text-headingColor">Hub</span></h1>
      <div className="my-12">

      <form action="">
        <p className="mb-4 text-paragraphColor font-paragraphFont ">If you Don&apos;t have an account?<span className="font-bold text-secondaryColor">&nbsp; Kindly Register</span></p>
        <input className="w-full px-4 py-2 my-2 rounded-sm outline-none bg-mutedColor text-paragraphColor" type="text" placeholder="Enter Your Name*" />
        <input className="w-full px-4 py-2 my-2 rounded-sm outline-none bg-mutedColor text-paragraphColor" type="email" placeholder="Enter Your Email*" />
        <input className="w-full px-4 py-2 my-2 rounded-sm outline-none bg-mutedColor text-paragraphColor" type="password" placeholder="Enter Your Password*" />
        
        <button className="text-[1.5rem] mt-3 font-headingFont main-button">Register</button>
      </form>
    
      </div>
  
    </div>
  </dialog>
  </>
      
    )
}