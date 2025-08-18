// src/components/IngredientList/IngredientList.jsx

const IngredientList = ({ ingredients }) => {
  return (
    // STEP 3. map over the ingredients array to display each one
    <div> 
      <ul>
      {ingredients.map((ingredient, index) => (                            
          <li key={index} style={{ backgroundColor: ingredient.color }}>
            {ingredient.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientList;