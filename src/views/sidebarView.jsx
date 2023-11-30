import "/src/style.css"
import {sortDishes, dishType, menuPrice} from "/src/utilities.js";

export default function SidebarView(props){

    function handleMinusClickCB() {
        props.onNumberChange(props.number-1)
        }
    
    function handlePlusClick() {
        props.onNumberChange(props.number+1)
        }

    return(
    <div>

      <button disabled={props.number === 1} onClick={handleMinusClickCB}>-</button>
      {props.number}

      <button onClick={handlePlusClick}>+</button>
        
      <table>
        <tbody>      
        {(sortDishes([...props.dishes])).map(dishTableCB)}
        

        <tr>
                <td></td>
                <td>Total:</td>
                <td></td>

                            <td className="right">{(menuPrice(props.dishes)*props.number).toFixed(2)}</td>
                        </tr>         
                    </tbody>
                </table>
        

        <button onClick = {function sendToSummaryCB(){window.location.hash = '#/summary'}}>Summary</button>

        </div>
    );

    function dishTableCB(dish){

        function XClickHandlerACB() {
            props.onXClick(dish);
        }

        function handleLinkClickACB() {
            props.onLinkClick(dish);
            }
            
        return (<tr key={dish.id }>
                <td><button onClick={XClickHandlerACB}>X</button></td>

                <td><a href="#/details" onClick={handleLinkClickACB}>{dish.title}</a></td>

                <td>{dishType(dish)}</td>
                
                <td class="right">{(dish.pricePerServing*props.number).toFixed(2)}</td>

               </tr>);}
}

