// src/components/IngredientList/IngredientList.jsx

const IngredientList = ({ ingredients, addToBurger }) => {       // STEP 5. added `addToBurger` to destructured props
  return (
    // STEP 3. map over the ingredients array to display each one with STEP 4. a button with a `+` 
    <div> 
      <ul>
      {ingredients.map((ingredient, index) => (                            
          <li key={index} style={{ backgroundColor: ingredient.color }}>
            {ingredient.name}
            <button onClick={() => addToBurger(ingredient)}>+</button> {/*STEP 5. onClick to add burger ingredient*/}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientList;