export default function FirstSectionBar() {
    const sections = [
      {
        icon: "newspaper",
        title: "Menu",
        description: "Explore our delicious offerings",
      },
      {
        icon: "bicycle",
        title: "Delivery",
        description: "Get your favorites delivered to your door",
      },
      {
        icon: "calendar",
        title: "Reservation",
        description: "Book your table today",
      },
    ];
  
    return (
      <div className="p-20 h-fit bg-primaryColor">
        <h1 className="mb-16 text-6xl text-center font-headingFont text-headingColor">
        &quot;Experience Excellence&quot;
        </h1>
        <div className="flex flex-wrap items-center justify-center font-paragraphFont">
          {sections.map((section, index) => (
            <div
              key={index}
              className="w-56 p-6 mx-12 my-4 font-bold duration-300 border rounded-lg h-60 hover:bg-headingColor hover:text-primaryColor text-headingColor border-headingColor"
            >
              <div className="text-6xl text-center">
                <ion-icon name={section.icon}></ion-icon>
              </div>
              <p className="py-3 text-3xl text-center">{section.title}</p>
              <p className="text-center">{`"${section.description}"`}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  