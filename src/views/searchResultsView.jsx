import "/src/style.css"

export default function SearchResultsView(props) {
  
  function renderSearchResultsACB(dish){
  return (
    <span
    key={dish.id}
    onClick={function handleDishClickACB(){
        props.onDishSelect(dish) 
        window.location.hash = '#/details';
      }}
    class="searchResults"
    >

    <div class="dishItem">
    <img 
    src={dish.image}
    height="100">
    </img>

    <div>
    {dish.title}
    </div>

    </div>
    
    </span>
  )
  }

  return(
  <div
  class="searchResultsBody"
  >
    {[...props.searchResults].map(renderSearchResultsACB)}
  </div>
  
  )
}