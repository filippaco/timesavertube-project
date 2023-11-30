import SearchFormView from '../views/searchFormView';
import SearchResultsView from '../views/searchResultsView';
import { observer } from "mobx-react-lite";

export default observer( 
function Search(props) {
  
  function setSearchTextACB(txt) {
    props.model.setSearchQuery(txt);
  }

  function setDishTypeACB(newType) {
    props.model.setSearchType(newType);
  }

  function searchACB() {
    props.model.doSearch(props.model.searchParams);
  }

  function selectDishCB(dish){
    props.model.setCurrentDish(dish.id)
  }


  function renderSearchResults(promiseState) {
    if (promiseState.error) {
      return <p>{promiseState.error}</p>;

    } else if (promiseState.promise && !promiseState.data) {
      return <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading" />;
      
    } else if (promiseState.promise && promiseState.data) {
      return (
      <div>
        <SearchResultsView
          searchResults= {props.model.searchResultsPromiseState.data}
          onDishSelect={selectDishCB}
        />
        
        
        </div>
      );

    } else {
      return <p>no data</p>;
    }
  }

  return (
    <div>
      <SearchFormView
        dishTypeOptions={["starter", "main course", "dessert"]}
        text={props.model.searchParams?.query || ''}
        type={props.model.searchParams?.type || ''}
        onTextChange={setSearchTextACB} 
        onTypeChange={setDishTypeACB} 
        onSearch={searchACB}
      />
      {renderSearchResults(props.model.searchResultsPromiseState)}
    </div>
  );
});
