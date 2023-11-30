import dishesConst from "../test/dishesConst";

function compareIngredientsCB(ingredientA, ingredientB){

    if(ingredientA.aisle < ingredientB.aisle)
        { return -1;}
    if(ingredientA.aisle > ingredientB.aisle)
        { return 1;}

    if(ingredientA.aisle === ingredientB.aisle){
        if(ingredientA.name < ingredientB.name)
            {return -1;}
        if (ingredientA.name > ingredientB.name)
            {return 1;}
}


}


function sortIngredients(ingredients){
    return [...ingredients].sort(compareIngredientsCB)
}

const dishTypeRanking={
    "starter":1,
    "main course":2,
    "dessert":3,
    "":0
};

function isKnownTypeCB(type){
    return dishTypeRanking[type] !== undefined;

}

function dishType(dish){
    return (dish.dishTypes && Array.isArray(dish.dishTypes) && dish.dishTypes.find(isKnownTypeCB)) || "";    
}



function __give_a_proper_name_CB(dishA, dishB){

    return dishTypeRanking[dishType(dishA)] - dishTypeRanking[dishType(dishB)]
}



function sortDishes(dishes){
    return [...dishes].sort(__give_a_proper_name_CB);

}

function shoppingList(dishes){
    const result={};

    function keepJustIngredientsCB(dish){
        return dish.extendedIngredients;
    }
    

    function ingredientCB(ingredient){
        if(result[ingredient.id] === undefined){  // more general: !result[ingredient.id]

            result[ingredient.id]={...ingredient};
            
            // JS Notes about the line above:
            // 1)    result[ingredient.id] 
            // In JS object.property is the same as object["property"] but the second notation is more powerful because you can write
            // object[x]  where x=="property"
            
            // 2)    {...ingredient } creates a *copy* of the ingredient (object spread syntax)
            // we duplicate it because we will change the object below
        } else {
            // since result[ingredient.id] is not defined, it means that the ingredient has been encountered before.
            // so we add up the amount:
            result[ingredient.id].amount +=  ingredient.amount;
        }
    }

    const arrayOfIngredientArrays= dishes.map(keepJustIngredientsCB); /*TODO pass the callback that transforms a dish to its ingredients */
    const allIngredients= arrayOfIngredientArrays.flat();    
    allIngredients.forEach(ingredientCB); /* TODO: pass the callback that treats an ingredient */

    // Note: the 3 lines above can be written as a function chain:
    // dishes.map(callback1).flat().forEach(callback2);

    // now we transform the result object into an array: we drop the keys and only keep the values
    return Object.values(result);
}


function menuPrice(dishesArray){
    // TODO callback1: given a dish, return its price. Look in /test/dishesConst.js to find out the name of the dish price property. 
    function getPriceCB(dish){
        return dish.pricePerServing;
    }
  
    function sumReducerCB(accumulator, price){
        return accumulator + price}
    
    return dishesArray.map(getPriceCB).reduce(sumReducerCB, 0);
}




export {compareIngredientsCB, sortIngredients, isKnownTypeCB, dishType, sortDishes,__give_a_proper_name_CB, shoppingList, menuPrice /*TODO add more here! */};
