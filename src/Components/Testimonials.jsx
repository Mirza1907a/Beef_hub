import { useEffect } from 'react';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel';

export default function Testimonials() {
  const CaroselData = [
    {
      color: 'red',
      content: `"I had the most amazing dining experience at Beef Hub! The Classic Beef Burger was absolutely incredible, and the service was impeccable. Every bite was a burst of flavors, and the patty was cooked to perfection. The ambiance added to the overall experience, making it unforgettable. Highly recommended!"`,
      name: 'Ali',
      email: 'ALI@gmail.com'
    },
    {
      color: 'blue',
      content: `"The Veggie Delight Burger was a game-changer for me. Fresh ingredients, delicious flavors, and a cozy atmosphere made it a fantastic visit. The texture of the patty and the perfectly toasted bun complemented each other so well. Thank you, Beef Hub, for a great vegetarian option!"`,
      name: 'Sara',
      email: 'sara.love@gmail.com'
    },
    {
      color: 'green',
      content: `"Beef Hub's Spicy BBQ Burger was an explosion of flavors. The perfect blend of spices and the juiciest beef patty I've ever tasted made it stand out. The barbecue sauce had just the right kick, and the portion size was generous. Will definitely recommend it to my friends!"`,
      name: 'Ahmed',
      email: 'ahmed.spice@gmail.com'
    },
    {
      color: 'yellow',
      content: `"The staff was incredibly friendly, and the ambiance was great. The Mushroom Swiss Burger was cooked to perfection with melted Swiss cheese and sautéed mushrooms. It was a delightful treat, paired perfectly with crispy fries and a refreshing drink. A five-star experience all around!"`,
      name: 'Fatima',
      email: 'fatima.smile@gmail.com'
    },
    {
      color: 'purple',
      content: `"Beef Hub knows how to make a burger! The Double Cheese Beef Burger was heavenly, with layers of cheese melting over a juicy patty. The fries were crispy and perfectly seasoned, adding to the meal. The service was quick, and I left feeling satisfied. Loved it!"`,
      name: 'Usman',
      email: 'usman.burger@gmail.com'
    },
    {
      color: 'orange',
      content: `"I had the Chicken Zinger, and it was an absolute delight. The crispy coating and tender chicken were spot on. The spicy mayo added an extra zing, making every bite irresistible. It’s hard to find such quality at this price. Great value for money!"`,
      name: 'Aisha',
      email: 'aisha.zinger@gmail.com'
    },
    {
      color: 'pink',
      content: `"Beef Hub's menu has something for everyone. The kids enjoyed their meals, and my favorite was the Smokey Beef Burger. The smoky flavor was unique and complemented the fresh ingredients. It’s a perfect family outing spot with an inviting environment!"`,
      name: 'Zainab',
      email: 'zainab.family@gmail.com'
    },
    {
      color: 'cyan',
      content: `"The Garlic Mayo Burger was bursting with flavor! The garlic-infused mayo paired with a perfectly grilled patty was a match made in heaven. The portions were generous, and the service was top-notch. A welcoming atmosphere made the visit even better. I’ll definitely be back soon!"`,
      name: 'Bilal',
      email: 'bilal.mayo@gmail.com'
    },
    {
      color: 'brown',
      content: `"This place is a hidden gem! The Philly Cheese Steak Burger was out of this world. Tender steak, melted cheese, and sautéed onions made every bite an experience to remember. The presentation and taste exceeded my expectations. Will surely visit again!"`,
      name: 'Kashif',
      email: 'kashif.steak@gmail.com'
    },
    {
      color: 'black',
      content: `"I tried the Beef Bacon Burger, and it was phenomenal. The crispy bacon and juicy beef patty were a perfect match. The flavors were bold, and the fresh ingredients enhanced the burger. Highly impressed with the variety and quality at Beef Hub!"`,
      name: 'Hassan',
      email: 'hassan.bacon@gmail.com'
    }
  ];
  

  // Initialize the carousel
  useEffect(() => {
    $('.owl-carousel').owlCarousel({
      items: 1,
      loop: true,
      margin: 10,
      nav: true,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true,
    });

    // Optional cleanup (if needed)
    return () => {
      $('.owl-carousel').trigger('destroy.owl.carousel');
    };
  }, []);

  return (
    <div id='testimonials'
      className="bg-fixed h-[90vh] bg-cover flex justify-center items-center "
      style={{ backgroundImage: `url('assets/images/facts.jpg')` }}
    >
      <div className="owl-carousel">
        {CaroselData.map((data, index) => (
          <div
            key={index}
            className="p-4 bg-primaryColor/30 backdrop-blur-sm flex rounded-md mx-4 min-h-[50vh] max-h-fit"
          >
            <div
              className="flex flex-col justify-between p-6 rounded-md text-paragraphColor"
              
            >
              <div
                className="w-20 h-20 rounded-full"
                style={{ backgroundColor: data.color }}
              ></div>
              <p className="py-3 font-paragraphFont">{data.content}</p>
              <div>
                <p className="text-2xl font-headingFont text-headingColor">
                  {data.name}
                </p>
                <p>{data.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
