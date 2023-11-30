export default function SearchFormView(props) {

  function onTextChangeACB(evt){
    props.onTextChange(evt.target.value) }

  function onTypeChangeACB(evt){
    props.onTypeChange(evt.target.value)}

  function onSearchACB(){
    props.onSearch()
  }
  
  function arrayRenderingCB(option,index) {
    return (
      <option 
      key={index} 
      value={option}
      >
      {option}
      </option>
    );
  }

  
  return (
      <div>
        <input
        type="text"
        value={props.text || ''}
        placeholder="Enter search text"
        onChange = {onTextChangeACB}
        >
        </input>
        <select
          value = {props.type || ''}
          onChange = {onTypeChangeACB}
          >
          <option
            value=""
            >
            Choose:
          </option>
          {[...props.dishTypeOptions].map(arrayRenderingCB)}
        </select>
        <button type="button" onClick={onSearchACB}>Search!</button>
        
        <button onClick = {function sendToSummaryCB(){window.location.hash = '#/summary'}}>Summary</button>
      </div>
  );
}

