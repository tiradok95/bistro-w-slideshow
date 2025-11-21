import React, { useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EventSlideshow from './components/EventSlideshow';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import Events from './components/Events';

// Menu data from CSV
const menuData = [
  { Category: "Starters", Dish: "French Onion Soup", Price: "12.95", Description: "Slow-Cooked Sweet Onions in a Savory Beef Broth, Infused Red Wine, Thyme, Toasted Baguette and Swiss Cheese", Image: "https://i.postimg.cc/W44DCzvx/temp-Image-QAL1-RJ.avif" },
  { Category: "Starters", Dish: "Tuna Tartare", Price: "18.95", Description: "Ahi Tuna, Avocado Purée, Ponzu Sauce, Sesame Seeds, garnished with Wonton Crisps", Image: "https://i.postimg.cc/g0BwWpcw/temp-Image-Ky5-Ka7.avif" },
  { Category: "Starters", Dish: "Shrimp Gastrique", Price: "14.95", Description: "Sautéed Shrimp, Capers, Tomatoes and Pearl Onions, Wine Butter Sauce served over Parsnip Purée", Image: "https://i.postimg.cc/zBZVbpPx/temp-Imagefo-Rz5-O.avif" },
  { Category: "Starters", Dish: "Niçoise Salad", Price: "14.95", Description: "Mixed Greens, Potatoes, Artichokes, Olives, Green Beans, Tomatoes and Cucumbers tossed with a House Dressing (Vegan)", Image: "https://i.postimg.cc/GtHjNb8b/IMG-2296.avif" },
  { Category: "Starters", Dish: "French Bistro Salad", Price: "12.95", Description: "Mixed Greens, Cucumbers, Pickled Red Onions, Honey Glazed Pecans, Goat Cheese and House Dijon Vinaigrette", Image: "https://i.postimg.cc/rmsVkg2v/temp-Imagej-XQ9-N4.avif" },
  { Category: "Starters", Dish: "House Caprese", Price: "13.95", Description: "Ripe Tomatoes, Fresh Mozzarella, Balsamic Glaze, Baby Arugula and Extra Virgin Olive Oil", Image: "https://i.postimg.cc/ZnCLgJBb/IMG-7061.avif" },
  { Category: "Starters", Dish: "Caesar Salad", Price: "15.95", Description: "Crispy chopped Romaine, tossed with a creamy Caesar Dressing, Garlic Croutons and Parmesan Cheese", Image: "https://i.postimg.cc/cHCxSTG9/temp-Imagewtnsf-U.avif" },
  { Category: "Main", Dish: "Braised Pork Osso Bucco", Price: "36.95", Description: "Braised Pork Osso Bucco, Carrots, Pearl Onions, Au Jus and Sweet Mashed Potatoes", Image: "https://i.postimg.cc/wMs9tvvp/temp-Imageoy-Skf-X.avif" },
  { Category: "Main", Dish: "Crispy Duck Breast", Price: "34.95", Description: "Wild Mushroom Risotto, Red Wine Reduction and Fried Leeks", Image: "https://i.postimg.cc/bNQ224Lc/temp-Image-Lf-IOHw.avif" },
  { Category: "Main", Dish: "Beef Wellington", Price: "Market Price", Description: "Served with Creamy Potatoes, Green Beans and Cognac Cream Sauce", Image: "https://i.postimg.cc/vBk6WsC2/temp-Imagej-GMki-P.avif" },
  { Category: "Main", Dish: "Boneless Half Chicken", Price: "31.95", Description: "Pan-Seared Free Range Chicken served with Creamy Mashed Potatoes, Roasted Brussel Sprouts and Wholegrain Mustard Cream Sauce", Image: "https://i.postimg.cc/pL0xDHbY/IMG-5094.avif" },
  { Category: "Main", Dish: "Parisian Style Steak Frites", Price: "Market Price", Description: "12 oz Ribeye, Sauce Bordelaise, Roasted Baby Carrots, Garlic Butter and Crispy Fries", Image: "https://i.postimg.cc/7YfCGvQk/temp-Image1i-WI4j.avif" },
  { Category: "Main", Dish: "Pan-Seared Red Snapper", Price: "35.95", Description: "Red Snapper served over White Rice with Lemon Wine Garlic Sauce, Tomatoes, Capers, Pearl Onions and Fresh Herbs", Image: "https://i.postimg.cc/s20Brzfc/temp-Image-V33-Ep5.avif" },
  { Category: "Main", Dish: "Salmon en Croute", Price: "33.95", Description: "Fresh Salmon Stuffed with Spinach, wrapped in puff pastry, served over a Parmesan Risotto and Lobster Cream Beurre Blanc", Image: "https://i.postimg.cc/tJV91TTd/temp-Imageyu-PEHk.avif" },
  { Category: "Main", Dish: "French Onion Ravioli", Price: "29.95", Description: "Cheese Ravioli simmered in rich French Onion Soup topped with Crispy Bacon and Grated Swiss Cheese", Image: "https://i.postimg.cc/85Y1PW1c/temp-Imagen-Jqg-Um.avif" },
  { Category: "Main", Dish: "Pistachio Bacon Lamb Shank", Price: "34.95", Description: "Roasted Lamb Shank Crusted with Pistachio and Wrapped with bacon served over Creamy Mashed Potatoes, Baby Carrots and Red Wine Reduction", Image: "https://i.postimg.cc/NMN4pKMt/IMG-2199.avif" },
  { Category: "Main", Dish: "Crevettes au Limoncello", Price: "29.95", Description: "Sautéed Shrimp, Garlic , Shallots, Lemon and Bok Choy, served with Tagliatelle Pasta tossed in Limoncello & White Wine Butter Sauce, garnished with Toasted Garlic and Parmesan Cheese", Image: "https://i.postimg.cc/m2c8BgCk/temp-Imagey-M114q.avif" },
  { Category: "Main", Dish: "Truffle Cheese Tortellini", Price: "29.95", Description: "Cheese Tortellini tossed with a Cream Wild Mushroom Sauce, Cherry Tomatoes, Roasted Pear Onions and Toasted Pine Nuts", Image: "https://i.postimg.cc/wT7tyKb8/temp-Image-ARBOah.avif" },
  { Category: "Sides", Dish: "Roasted Baby Carrots", Price: "7.95", Description: "", Image: "https://i.postimg.cc/k4GJmwPj/temp-Image-Bqj9-Iy.avif" },
  { Category: "Sides", Dish: "Buttery Green Beans", Price: "5.95", Description: "", Image: "https://i.postimg.cc/gjnK5GX6/IMG-2318.avif" },
  { Category: "Sides", Dish: "Truffle Parmesan Fries", Price: "9.95", Description: "", Image: "https://i.postimg.cc/Nf5y9hPL/temp-Image2xjl-HK.avif" },
  { Category: "Sides", Dish: "Creamy Mashed Potatoes", Price: "5.95", Description: "" },
  { Category: "Sides", Dish: "Roasted Brussel Sprouts", Price: "7.95", Description: "" },
  { Category: "Desserts", Dish: "Crème Brulée", Price: "10.00", Description: "", Image: "https://i.postimg.cc/QxG34jCR/temp-Imagew-Ss-Nv-V.avif" },
  { Category: "Desserts", Dish: "Petit Gateau", Price: "11.00", Description: "", Image: "https://i.postimg.cc/y69RvCyr/temp-Image-DIr2-Gw.avif" },
  { Category: "Desserts", Dish: "Bourbon Caramel Bread Pudding", Price: "10.00", Description: "", Image: "https://i.postimg.cc/vTcvjGgV/IMG-7980-preview.avif" },
  { Category: "Kids", Dish: "Cheeseburger and Fries", Price: "10.99", Description: "", Image: "https://i.postimg.cc/7YQdnRMx/temp-Imagec31dq-N.avif" },
  { Category: "Kids", Dish: "Spaghetti & Meatballs", Price: "10.99", Description: "", Image: "https://i.postimg.cc/Sxgsdk1y/temp-Image7-Ooi-Lh.avif" },
  { Category: "Kids", Dish: "Chicken Tenders and Fries", Price: "10.99", Description: "", Image: "https://i.postimg.cc/Yqh4GcyM/temp-Image-Mt-Ug-Lm.avif" },
  { Category: "Kids", Dish: "Cheese Tortellini", Price: "10.99", Description: "", Image: "https://i.postimg.cc/nhGdwwqt/temp-Image-Io-YPz-C.avif" }
];

// Bar Menu data from CSV
const barMenuData = [
  { Category: "Sandwiches", "Item Name": "French Dip", Price: "16.95", Description: "Crispy Baguette with Roast Beef, Caramelized Onions, Swiss and Au Jus", Image: "https://i.postimg.cc/Px7trZt5/temp-Image-Cub92r.avif" },
  { Category: "Sandwiches", "Item Name": "Truffle Burger", Price: "16.95", Description: "Craft Half Pound Burger with Swiss Cheese, Lettuce, Tomatoes, Crispy Bacon, and Truffle Aioli", Image: "https://i.postimg.cc/yYkJgqr7/temp-Imageawl4-HN.avif" },
  { Category: "Sandwiches", "Item Name": "Bacon Jam Burger", Price: "16.95", Description: "Craft Half Pound Burger with Cheddar Cheese, Lettuce, Tomatoes, Crispy Onions, Bacon Jam, Maple Aioli on a Brioche Bun", Image: "https://i.postimg.cc/pTS2X8Pq/temp-Imagea-M2e-Kw.avif" },
  { Category: "Desserts", "Item Name": "Crème Brulée", Price: "10.00", Description: "", Image: "https://i.postimg.cc/QxG34jCR/temp-Imagew-Ss-Nv-V.avif" },
  { Category: "Desserts", "Item Name": "Petit Gateau", Price: "11.00", Description: "", Image: "https://i.postimg.cc/y69RvCyr/temp-Image-DIr2-Gw.avif" },
  { Category: "Desserts", "Item Name": "Bourbon Caramel Bread Pudding", Price: "10.00", Description: "", Image: "https://i.postimg.cc/vTcvjGgV/IMG-7980-preview.avif" },
  { Category: "Soups & Salads", "Item Name": "French Onion Soup", Price: "12.95", Description: "Slow-Cooked Sweet Onion in a Savory Beef Broth, Infused Red Wine, Thyme, Toasted Baguette and Swiss Cheese", Image: "https://i.postimg.cc/W44DCzvx/temp-Image-QAL1-RJ.avif" },
  { Category: "Soups & Salads", "Item Name": "French Bistro Salad", Price: "12.95", Description: "Mixed Greens, Baby Cucumbers, Pickled Red Onions, Honey Glazed Walnuts, Goat Cheese, House Dijon Vinaigrette", Image: "https://i.postimg.cc/rmsVkg2v/temp-Imagej-XQ9-N4.avif" },
  { Category: "Soups & Salads", "Item Name": "Shrimp or Chicken Caesar Salad", Price: "15.95", Description: "Crispy chopped Romaine, tossed with a creamy Caesar Dressing, Garlic Croutons, Parmesan Cheese, Roasted Lemon Shrimp or Grilled Chicken", Image: "https://i.postimg.cc/cHCxSTG9/temp-Imagewtnsf-U.avif" },
  { Category: "Soups & Salads", "Item Name": "House Caprese", Price: "13.95", Description: "Ripe Red Tomatoes, Fresh Mozzarella, Baby Arugula, Balsamic Glaze and Extra Virgin Olive Oil", Image: "https://i.postimg.cc/ZnCLgJBb/IMG-7061.avif" },
  { Category: "Appetizers", "Item Name": "Tuna Tartare", Price: "18.95", Description: "Ahi Tuna, Avocado Purée, Ponzu Sauce and Sesame Seeds garnished with Wonton Crisps", Image: "https://i.postimg.cc/g0BwWpcw/temp-Image-Ky5-Ka7.avif" },
  { Category: "Appetizers", "Item Name": "Truffle Parmesan Fries", Price: "9.95", Description: "Crispy French Fries Tossed with Parmesan Cheese and Truffle Oil, served with a side of Truffle Aioli", Image: "https://i.postimg.cc/Nf5y9hPL/temp-Image2xjl-HK.avif" },
  { Category: "Appetizers", "Item Name": "Meatball Parmegiana", Price: "13.95", Description: "Served with Caramelized Onions, Spicy Pomodoro Sauce topped with Parmesan Cheese", Image: "https://i.postimg.cc/SsPyN8yQ/temp-Imagefp9-Y4-K.avif" },
  { Category: "Appetizers", "Item Name": "Shrimp Gastrique", Price: "14.95", Description: "Sautéed Shrimp, Tomatoes and Pearl Onions, Capers, Wine Butter Sauce served over Parsnip Puree", Image: "https://i.postimg.cc/zBZVbpPx/temp-Imagefo-Rz5-O.avif" },
  { Category: "Appetizers", "Item Name": "Charcuterie Board - Serves Two", Price: "20.95", Description: "Assorted Cured Sausages, Cheeses, Jams, Nuts, Olives and Crostini", Image: "https://i.postimg.cc/tTRk339K/IMG-1332.avif" }
];

// Lunch Menu data from CSV
const lunchMenuData = [
  { Category: "Salads", Dish: "Niçoise Salad", Price: "12.95", Description: "Mixed Greens, Potatoes, Artichokes, Olives, Green Beans, Tomatoes and Cucumber, tossed with a House Dressing (Vegan)", Image: "https://i.postimg.cc/GtHjNb8b/IMG-2296.avif" },
  { Category: "Salads", Dish: "French Bistro Salad", Price: "10.95", Description: "Mixed Greens, Cucumbers, Pickled Red Onions, Honey Glazed Pecans and Goat Cheese, tossed with a Dijon Vinaigrette Dressing (Vegetarian)", Image: "https://i.postimg.cc/rmsVkg2v/temp-Imagej-XQ9-N4.avif" },
  { Category: "Salads", Dish: "Caesar Salad", Price: "10.95", Description: "Crispy chopped Romaine tossed with a creamy Caesar Dressing, Garlic Croutons and Parmesan Cheese. Add chicken or shrimp +$4.99", Image: "https://i.postimg.cc/cHCxSTG9/temp-Imagewtnsf-U.avif" },
  { Category: "Pasta", Dish: "Shrimp Puttanesca", Price: "17.95", Description: "Sautéed Shrimp, Zesty Roman Tomato Sauce with Garlic, Capers, Artichokes, Kalamata Olives, served over Spaghetti with Parmesan Cheese", Image: "https://i.postimg.cc/636crrBd/IMG-0628.avif" },
  { Category: "Pasta", Dish: "French Onion Ravioli", Price: "17.95", Description: "Cheese Ravioli simmered in rich French Onion Soup topped with Crispy Bacon and Grated Swiss Cheese", Image: "https://i.postimg.cc/85Y1PW1c/temp-Imagen-Jqg-Um.avif" },
  { Category: "Pasta", Dish: "Spaghetti & Meatballs", Price: "14.95", Description: "Meatballs served over Spaghetti with Pomodoro Sauce, Caramelized Onions and Parmesan Cheese", Image: "https://i.postimg.cc/KvZbKzkq/IMG-0627.avif" },
  { Category: "Kids", Dish: "Cheeseburger and Fries", Price: "9.95", Description: "", Image: "https://i.postimg.cc/7YQdnRMx/temp-Imagec31dq-N.avif" },
  { Category: "Kids", Dish: "Chicken Tenders and Fries", Price: "9.95", Description: "", Image: "https://i.postimg.cc/Yqh4GcyM/temp-Image-Mt-Ug-Lm.avif" },
  { Category: "Kids", Dish: "Spaghetti Meatballs", Price: "9.95", Description: "", Image: "https://i.postimg.cc/Sxgsdk1y/temp-Image7-Ooi-Lh.avif" },
  { Category: "Kids", Dish: "Cheese Ravioli", Price: "9.95", Description: "" },
  { Category: "Craft Burgers", Dish: "Truffle Burger", Price: "15.95", Description: "Half Pound Burger with Swiss Cheese, Lettuce, Tomatoes, Crispy Bacon and Truffle Aioli on a Brioche Bun", Image: "https://i.postimg.cc/yYkJgqr7/temp-Imageawl4-HN.avif" },
  { Category: "Craft Burgers", Dish: "Bacon Jam Burger", Price: "15.95", Description: "Half Pound Burger with Cheddar Cheese, Lettuce, Tomatoes, Crispy Onions, Maple Aioli and Bacon Jam on a Brioche Bun", Image: "https://i.postimg.cc/pTS2X8Pq/temp-Imagea-M2e-Kw.avif" },
  { Category: "Sandwiches", Dish: "French Dip", Price: "14.95", Description: "Crispy French Roll with Roast Beef, Caramelized Onions, Swiss Cheese, served with Au Jus", Image: "https://i.postimg.cc/Px7trZt5/temp-Image-Cub92r.avif" },
  { Category: "Sandwiches", Dish: "Chicken Tender BLT", Price: "14.95", Description: "Chicken Tenders with melted Cheddar Cheese, Bacon, Lettuce, Tomatoes and Spicy Sriracha Aioli on a French Roll" },
  { Category: "Sandwiches", Dish: "La Parigi-Italiana", Price: "14.95", Description: "Salami, Coppa, Fresh Mozzarella, Arugula, Pickled Red Onions, Tomatoes, Green Olive Oil, Balsamic Glaze on a French Roll", Image: "https://i.postimg.cc/9MxpJDfx/IMG-0620.avif" },
  { Category: "Soup", Dish: "French Onion Soup", Price: "9.00", Description: "", Image: "https://i.postimg.cc/W44DCzvx/temp-Image-QAL1-RJ.avif" },
  { Category: "Soup", Dish: "Soup of the Day", Price: "9.00", Description: "" },
  { Category: "The Signature Pairing", Dish: "½ Sandwich and Soup", Price: "14.95", Description: "" },
  { Category: "The Signature Pairing", Dish: "½ Sandwich and Salad", Price: "14.95", Description: "" },
  { Category: "The Signature Pairing", Dish: "½ Salad and Soup", Price: "14.95", Description: "", Image: "https://i.postimg.cc/xCsRtXd4/IMG-0601.avif" },
  { Category: "The Signature Pairing", Dish: "Add Chicken or Shrimp", Price: "+3.99", Description: "" }
];

function App() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState<string>('home');

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutUs />;
      case 'events':
        return <Events />;
      default:
        return (
          <>
            <Hero onMenuClick={scrollToMenu} />
            <EventSlideshow />
            <div ref={menuRef}>
              <MenuSection
                menuItems={menuData}
                lunchMenuItems={lunchMenuData}
                barMenuItems={barMenuData}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onPageChange={handlePageChange} />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
}

export default App;