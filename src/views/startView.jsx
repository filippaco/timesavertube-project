import "/src/style.css"

function StartView(props){

    function SearchACB(){
        props.searchEvent()
    }

    function searchTextACB(value) {
        props.searchTextEvent(value)
      }


    return (
        <div className="searchBar">
            <input className="Bar" 
                onChange={(e) => {
                searchTextACB(e.target.value);
                }}
                value={props.text || ""}
                placeholder="Enter text..."
            ></input>
            <button onClick={SearchACB} name="Search" type="button">Search</button>
                  {/* Progress Bar */}
                  <progress className="progression-bar" value={progress} max="100">
      Loading
    </progress>
        </div>
  );

}

export default StartView;
