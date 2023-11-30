import "/src/style.css"

export default function DetailsView(props) {

  function ingredientDetailsACB(ingredient){
    return( <tr key={ingredient.id}>
        <td>{ingredient.name}</td> 
        <td>{ingredient.amount} </td>
        <td>{ingredient.unit}</td>
      </tr>)
    }

  function onAddToMenuACB(dish){
    props.addToMenu(dish)
    window.location.hash = '#/search';
  }

  return (
    <div>

      <h1>{props.dishData.title}</h1>


      <span>
        <img src={props.dishData.image} alt={props.dishData.title} height="100" />
    
          <div>Price for one: {props.dishData.pricePerServing.toFixed(2)}</div>
  
          <div>For {props.guests} guests: {(props.dishData.pricePerServing * props.guests).toFixed(2)}</div>
       
      </span>

      <span>
        <h1>Ingredients</h1>

        <table>
          <tbody>
          {[...props.dishData.extendedIngredients].map(ingredientDetailsACB)}
          </tbody>
        </table>

        <div>
          <h3>Instructions</h3>
          <p>{props.dishData.instructions}</p>
        </div>

        {props.dishData.sourceUrl && (
          <div>
            <a href={props.dishData.sourceUrl} target="_blank" rel="noopener noreferrer">
              Go to recipe
            </a>
          </div>
        )}

        <div>
          <button
            onClick={onAddToMenuACB}
            disabled={props.isDishInMenu}
          >
            Add to Menu
          </button>
          <button onClick = {function sendToSearchCB(){window.location.hash = '#/search'}}>Cancel</button>
        </div>
      </span>

    </div>
  );
}

