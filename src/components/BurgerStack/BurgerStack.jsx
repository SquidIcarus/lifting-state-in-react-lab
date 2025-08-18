// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = ({ stack, removeFromBurger }) => {                // STEP 8. accept `stack` prop in the component parameter STEP.9 add `removeFromBurger` to destructured props
  return <ul>
    {stack.map((ingredient, index) => (             // STEP 8. map over the `stack` array to display each ingredient added
      <li key={index} style={{ backgroundColor: ingredient.color }}   // STEP 8. render the chosen ingredient with it's color and name
      >
        {ingredient.name}
        <button onClick={() => removeFromBurger(index)}>x</button>  {/*STEP 9. onClick to remove burger ingredient based on it's index*/}
      </li>
    ))}
  </ul>;
};

export default BurgerStack;
