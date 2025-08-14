import './index.css';
import React, { useState, useEffect } from 'react';

function App() {
const [wordsApi, setWordsApi ] = useState([])
const [search, setSearch] = useState('')
const [query, setQuery] = useState('');
const [error, setError] = useState(null); 



 useEffect(() =>{
  if (!query) return;
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${query}`)
  .then(res => {
  if(!res.ok) {
    throw new Error("word not found");
  }  
    return res.json()
  })
  .then((data) =>{
    localStorage.setItem('wordDefinitionsApi', JSON.stringify(data));
    const personnelData = JSON.parse(localStorage.getItem('wordDefinitionsApi'));
    setWordsApi(personnelData)
    setError(null);
    console.log(error)
  }, [])
  // console.log(wordsApi)
  .catch(err =>{
    setError(err.message);
    setWordsApi(null)
  })
 })

const handleSubmit = (e) => {
  e.preventDefault();
  setQuery(search.trim());
}


useEffect(() =>{
  
  }, [])

// const audioPlay = wordsApi.phonetics.find(audioP => audioP.audio)?.audio;

// const handleAudioPlay = () =>{
//   if(audioPlay){
//     const audio = new Audio(audioPlay);
//     audio.play();
  
//   }
//   else{
//     alert("No audio available")
//   }
// }


  return (
    <>   
    <div className="App">
      <header className="App-header"> 
      <div className="container">
        <header className="header">
            <h1>Words and Definitions API</h1>
            <p>Discover meanings, synonyms, and pronunciations</p>
        </header>

        <section className="search-section">
            <div className="search-container">
               <form htmlform ="searchInput" onSubmit={handleSubmit}>
                <input 
                type="text" 
                className="search-input" 
                placeholder="Enter a word to explore..." 
                id="searchInput"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                // onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button type='submit' className="search-btn" id="searchBtn">Search</button>
                </form>
              
            </div>
        </section>
        {wordsApi.length > 0 ? (
          
        <div className="features-grid">
          {wordsApi[0].meanings.map((meaning, index) => (
            <div key={index}>   
            {meaning.definitions.map((def, idx) => (
          <> 
            <div className="feature-card">
                <div className="feature-icon">📖</div>
                <h3>Definitions</h3>
                <h3>Word: {wordsApi[0].word}</h3>
                <p>parts of speech: {meaning.partOfSpeech}</p>
                  <div key={idx}> 
                    <p>{def.definition}</p>          
                  </div> 
                  <div> <span>The Synonyms</span>: {def.synonyms}</div>
                  <div> <span>The Antonyms</span>: {def.antonyms}</div>  
                <button style={{marginTop: "20px"}} className="feature-btn">Explore Definitions</button>
            </div>

             <div className="feature-card">
                <div className="feature-icon">🔄</div>
                <h3>Synonyms & Antonyms</h3>
                <p>Discover related words, synonyms, antonyms, and word relationships to expand your vocabulary</p>
                  <div>{def.synonyms}</div>
                  <div>{def.antonyms}</div>   
                <button className="feature-btn">Find Related Words</button>
             </div>  
             
      {/* {wordsApi.phonetics.map((phonetic, index) =>(
        <div className="feature-card">
            <div className="feature-icon">🎵</div>
            <h3>Pronunciation</h3>
            <p key={index}>{phonetic.text}</p>
            <button onClick={handleAudioPlay} className="feature-btn">play Audio</button>
            </div> 
        ))} */}
            
           </>
))}
            </div>
))}
        </div>
  ) : (
  <p className='noData'>No data found.</p>
      
)} 
        <section className="results-section">
            <div className="results-header">
                <h2 className="results-title">Search Results</h2>
                <span className="results-count" id="resultsCount">0 results</span>
            </div>
            
            <div id="resultsContainer">
                <div className="no-results">
                    <h3>Start your word exploration</h3>
                    <p>Enter a word in the search box above to begin discovering its meanings, synonyms, and more.</p>
                </div>
            </div>
        </section>
    </div>
      </header>
    </div>
  </>
  );
}

export default App;
