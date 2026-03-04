import './App.css'

  const bandNames = [
    {name: "Dire Straits", members: "Mark Knopfler, David Knopfler, John Illsley", formed: 1977},
    {name: "R.EM.", members: "Michael Stipe, David Knopfler, John Illsley", formed: 1980},
    {name: "Collective Soul", members: "Ed Roland, David Knopfler, John Illsley", formed: 1992},
    {name: "Traffic", members: "Steve Winwood, David Knopfler, John Illsley", formed: 1967}
  ];

  function Weclcome() {
  return <h1>Criminally Underrated Bands</h1>
  }

  function Band({name, members, formed}: {name: string; members: string; formed: number}) {

    return(
      <>
      <img />
      <h2>{name}</h2>
      <h3>Original Members: {members}</h3>
      <h3>Formed: {formed}</h3>
      </>
    );
  }

  function BandList(){
    return (
      <>
      {
        bandNames.map((singleBand) => (
          <Band {...singleBand} />
        ))
      }
      </>
    );
  }


function App() {

  return (
    <>
    <Weclcome />
    <BandList />
    </>
  )
}

export default App
