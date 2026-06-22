import{ useState, useEffect, useCallback } from "react";
import{Link} from"react-router-dom";
function Home(){
 
  const[text, setText]=useState("");
  const[translated, setTranslated]=useState("");
  const [language, setlanguage]=useState("ta");
  useEffect(() => {
    console.log("Translator App Loaded");
  },[]);
  const translateText= useCallback(async() =>{
    console.log("API Ready");
    setTranslated("loading...");
    console.log("Selected:", language);
    const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text';
    const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '87eb5ff6a2msh7a98ec967ef5908p1f15b2jsna0d6a48668e4',
		'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
		'Content-Type': 'application/json'
	},
  body: JSON.stringify( {
		from: 'auto',
		to: language,
		text: text
	}),
};

	const response = await fetch(url, options);
	const result = await response.json();
	console.log(result);
 setTranslated(result.trans);
},
  [text,language]);
  return(
    <div className="min-h-screen flex  flex-col items-center justify-center gap-4">
      <h1 className="text-4xl front-bold text-blue-500">Translator App 
      </h1>
      <input
      type="text"
      placeholder="Enter English"
      value={text}
      onChange={(e) =>
        setText(e.target.value)}
        className="border p-2 rounded w-72" 
      />
     <select
      value={language}
      onChange={(e) =>setlanguage(e.target.value)}
      className="border p-2 rounded"
      >
      <option value="ta">Tamil</option>
      <option value="hi">Hindi</option>
      <option value="fr">French</option>
      </select> 
      <br /><br />
      <button onClick={translateText}
        className="bg-blue-500 text-white px-4 py-2 rounded">
        Translate
        </button>
        <br>
        </br>

        <Link to="/random"
        className="text-blue-600 underline">
        Go to Random String Generator</Link>
      <p>Selected Language: {language}</p>
      <h2>{translated}</h2>
    </div>

  );
    }
  export default Home;