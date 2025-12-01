import React from "react";


class App1 extends React.Component
{

constructor()
{
    super()
    this.state=      {
            id:1,
            name:"rahul",

        }
    
}



    render()
    {
        console.log(this.state)
        return(
            <>
            <h1>hey</h1>


            <h2>your name is {this.state.id} ,,,,, {this.state.name}</h2>
            <h3></h3>
            </>
        )
    }

}
export default App1;