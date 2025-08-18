// STEP 1. import the 'IngredientList.jsx' and 'BurgerStack.jsx'
// STEP 2. initialize `useState` variable titled `stack`
// STEP 3. display the list of ingredients on the left side of the screen
// STEP 4. add a button with a `+` to each ingredient
// STEP 5. create `addToBurger` function. console log ingredient
// STEP 6. update `addToBurger` function to add ingredient to the `stack` state
// STEP 7. pass the `stack` to the `BurgerStack` component to display burger being built
// STEP 8. update the `BurgerStack` component to use the `stack` prop and display the chosen ingredients
// STEP 9. create a `removeFromBurger` function
// STEP 10. remove the ingredient from the rendered list of chosen ingredients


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


  const addToBurger = (ingredient) => {                      // STEP 5. function to add burger ingredient
    // console.log("Adding ingredient:", ingredient.name);      // STEP 5. logs the ingredient in the console
    setStack([...stack, ingredient]);                           // STEP 6. uses state setter function with spread operator to copy all existing items from current`stack` array then adding new `ingredient` to the end
    console.log("Current stack:", [...stack, ingredient]);       // STEP 6. logs the new array with current ingredients and the new ingredient at the end
  };

  const removeFromBurger = (index) => {                          // STEP 9. function to remove burger ingredient
    console.log("Removing ingredient at index:", index)          // STEP 9. logs the index of the ingredient removed.
    const newStack = stack.filter((ingredient, i) => i !== index);  // STEP 10. creates new array `newStack` and uses filter method to keep all ingredients except the one at the specified index
    setStack(newStack);                                             // STEP 10. for each ingredient, check if position `i` is NOT equal to the `index` to remove
  };                                                                // STEP 10. `setStack` updates state with the new array

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList
          ingredients={availableIngredients}  // STEP 3. pass the `availableIngredients` array as a prop
          addToBurger={addToBurger}           // STEP 5. pass the `addToBurger` function as a prop to the `ingredientList` component
        />
        <BurgerStack
          stack={stack}            // STEP 7. pass the `stack` to the `BurgerStack` component
          removeFromBurger={removeFromBurger}   // STEP 9. pass the `removeFromBurger` function as a prop to the `BurgerStack` component
        />
      </section>
    </main>
  );
};


export default App;
