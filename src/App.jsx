// STEP 1. import the 'IngredientList.jsx' and 'BurgerStack.jsx'
// STEP 2. initialize `useState` variable titled `stack`
// STEP 3. display the list of ingredients on the left side of the screen

import { useState } from 'react'
import IngredientList from './components/IngredientList/IngredientList';  // STEP 1.
import BurgerStack from './components/BurgerStack/BurgerStack';           // STEP 1.
import './App.css';



const App = () => {
  const [stack, setStack] = useState([]);                    // STEP 2. initialized `stack` state set as an empty array
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Lettuce Wrap', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList ingredients={availableIngredients} />    {/*STEP 3. pass the `availableIngredients` array as a prop */}
        <BurgerStack />
      </section>
    </main>
  );
};

export default App;

