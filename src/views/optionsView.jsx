import "/src/style.css"

export default function OptionsView() {
  return ( 
    <div className="buttonsParent">
      <div className="topFlexChild">
        <button className="button" onClick={() => alert('Summary clicked!')}>
          Summary
        </button>
      </div>
      <div className="middleFlexChild">
        <button className="button" onClick={() => alert('Sentiment Analysis clicked!')}>
          Sentiment Analysis
        </button>
      </div>
      <div className="lastFlexChild">
        <button className="button marginButton" onClick={() => alert('New clicked!')}>
          New
        </button>
        <button className="button" onClick={() => alert('Save clicked!')}>
          Save
        </button>
      </div>
    </div>
  )
}
