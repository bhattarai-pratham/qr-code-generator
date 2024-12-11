import NavBar from "./../components/NavBar/NavBar";


function Testing() {
  return (
    <NavBar isAdvancedView={false} toggleAdvancedView={function (): void {
          throw new Error("Function not implemented.");
      } } />
  )
}

export default Testing