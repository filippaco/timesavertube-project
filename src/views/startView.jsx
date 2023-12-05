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
            {props.loading && (
            <progress
            value={props.progress || 0}
            max="100"
            style={{ width: '100%' }}
            ></progress>
            )}
        </div>
  );

}

export default StartView;
