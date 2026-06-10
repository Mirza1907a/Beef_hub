import { Link as RouterLink } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

export default function Header() {
  const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Testimonials", to: "testimonials" },
    { name: "Products", to: "products" },
  ];

  const icons = [
    { name: "search", onClick: () => Search_Icon_Modal.showModal(), title: "Search" },
    { name: "person", onClick: () => User_Icon_Modal.showModal(), title: "User Profile" },
    { name: "cart", onClick: () => console.log("Cart clicked"), title: "Cart" },
  ];

  return (
    <header>
      {/* Top Navigation */}
      <nav className="fixed top-0 z-50 flex items-center justify-between w-full px-4 py-4 bg-primaryColor/50 backdrop-blur-sm text-secondaryColor">
        <h1 className="text-4xl font-mainFontFamily text-paragraphColor">
          Beef <span className="font-bold text-headingColor">Hub</span>
        </h1>
        {/* Desktop Navigation */}
        <ul className="flex items-center">
          {navItems.map((item, index) => (
            <li
              key={index}
              className="md:inline-block mx-3 font-headingFont hidden text-[1.2rem] hover:text-headingColor"
            >
              {/* Use ScrollLink for smooth scrolling */}
              <ScrollLink
                to={item.to}
                smooth={true}
                duration={500}
                offset={-70} // Adjust for fixed header height
                spy={true}
                className="cursor-pointer"
              >
                {item.name}
              </ScrollLink>
            </li>
          ))}
        </ul>
        {/* Desktop Icons */}
        <ul className="flex items-center">
          {icons.map((icon, index) => (
            <li
              key={index}
              className="md:inline-block mx-3 text-[1.1rem] hidden font-headingFont hover:text-headingColor"
            >
              <ion-icon
                name={icon.name}
                onClick={icon.onClick}
                title={icon.title}
                aria-label={icon.title}
                className="text-center text-secondaryColor px-2 my-2 text-[20px] py-2 rounded transition duration-300"
              ></ion-icon>
            </li>
          ))}
          <li className="inline-block mx-3 text-2xl sideNavMenu md:hidden font-headingFont hover:text-headingColor">
            <ion-icon name="menu"></ion-icon>
          </li>
        </ul>
      </nav>

      {/* Side Navigation for Mobile */}
      <nav className="fixed z-50 flex flex-col justify-between h-screen px-8 py-4 transition-transform duration-500 bg-primaryColor/30 backdrop-blur-sm sideNav right-[-250px] text-secondaryColor md:hidden">
        <h1 className="text-4xl text-center sideNavCross hover:text-headingColor">
          <ion-icon name="close"></ion-icon>
        </h1>
        <ul>
          {navItems.map((item, index) => (
            <li
              key={index}
              className="hover:text-headingColor my-4 text-center font-headingFont text-[1.2rem]"
            >
              {/* Use ScrollLink for mobile smooth scrolling */}
              <ScrollLink
                to={item.to}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                className="cursor-pointer"
              >
                {item.name}
              </ScrollLink>
            </li>
          ))}
        </ul>
        <ul className="flex flex-col items-center">
          {icons.map((icon, index) => (
            <li
              key={index}
              className="inline-block mx-3 text-[1.3rem] my-2 font-headingFont hover:text-headingColor"
            >
              <ion-icon
                name={icon.name}
                onClick={icon.onClick}
                title={icon.title}
                aria-label={icon.title}
              ></ion-icon>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
