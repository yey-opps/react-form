import './App.css';
import React,{Component} from 'react' ;

class fourniture extends React.Component{
  constructor(props){
    super(props) ;
    this.state = {

      produit : {
        id:0,
        nom : '' ,
        image : null ,
        prix : 0 ,
        marque : '' 
      },

      listeProduits :  [],
      listeMarques : [],
      marquesDistincts : []
    }
  }

  getValue = (event) => {
    const {name,value} = event.target ;
    this.setState (
      (prevState) => ({
      produit : {
        ...prevState.produit ,
        [name] : value 
      }
    }), () =>{
    console.log('prod : '+ JSON.stringify(this.state.produit))
    })
  }

  addValue = () =>{
    this.setState ({
      listeProduits: [...this.state.listeProduits , this.state.produit  ] ,
      produit:{
        id:this.state.listeProduits[this.state.listeProduits.length-1].id+1,
        nom:'',
        prix:0,
        marque:''
    },
    })
    console.log('listeProd : '+ this.state.listeProduits)

  }

  bEdit = () =>{

  }
  
  sEdit = (p) =>{
    this.setState({
      produit : p
  })

  }

  removeFourniture = (prod) => {
    this.setState((prevState) => ({
      listeProduits: prevState.listeProduits.filter((p) => p !== prod),
    }));

  }

  

  render(){
    return (
      <>
        <nav>
          <h2>Fourniture</h2>

          <select name='selection' > 
            {this.state.marquesDistincts.map((m) => {
              return (<option>{m}</option>) })
            }
          </select>
        </nav>

        <div style = {{ display: 'flex', flexWrap: 'wrap' }} >
          {this.state.listeProduits.map((p, index) => (
            <div key={index} style={{ width: '33%', padding: '10px' }}>
              {p.image && typeof p.image === 'string' && <img src={p.image} alt={p.marque} />}
              <p>{p.nom}</p>
              <p>{p.prix}</p>
              
            </div>
          ))}
        </div> 

        {this.state.productsToShow < this.state.listeProduits.length && (
          <button onClick={this.handleMoreClick}>More</button>
        )}

        <div>
          {this.state.listeProduits.map((p) => {
            return( <div style={{width : '25%' }}>
              <p>{p.image}</p>
              <img src={p.image} alt={p.marque} />
              <p>{p.prix}</p>
              <button onClick={() => this.editFourniture(p.id)}>Edit</button>
              <button onClick={() => this.removeFourniture(p.id)}>Remove</button>
            </div>)
          })}
        </div>

        <footer style = {{backgroundColor : 'yellow' }} >
          <input name='nom' type='text'  placeholder='nom...' onChange={this.getValue} />
          <input name='image' accept='image/*' type='file'  placeholder='image...' onChange={this.getValue}/>
          <input name='prix' type='number'  placeholder='prix...' onChange={this.getValue} />
          <input name='marque' type='text'  placeholder='marque...' onChange={this.getValue} />

          <input type='button' value='edit' onClick={this.bEdit}/> 
          <input type='button' value='add' onClick={this.addValue}/> 
        </footer>

      </>
    )
  }

}

export default fourniture ;



