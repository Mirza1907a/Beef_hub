export default function ThirdSection() {
    const stats = [
      {
        icon: "fast-food",
        title: "Daily Orders",
        value: "+1500",
      },
      {
        icon: "happy-outline",
        title: "Happy Customers",
        value: "+5000",
      },
      {
        icon: "bicycle-outline",
        title: "Regular Delivery",
        value: "+500",
      },
    ];
  
    return (
      <div className="p-20 h-fit bg-primaryColor">
        <div className="flex flex-wrap items-center justify-center font-paragraphFont">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-between w-56 p-6 mx-12 my-4 font-bold duration-300 border rounded-lg h-60 hover:bg-headingColor hover:text-primaryColor text-headingColor border-headingColor"
            >
              <div className="text-6xl text-center">
                <ion-icon name={stat.icon}></ion-icon>
              </div>
              <p className="py-3 text-2xl text-center">{stat.title}</p>
              <p className="text-4xl text-center">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  