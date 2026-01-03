import React from 'react'

class Formulaire extends React.Component{

    constructor(props){
        super(props)
        this.state = {
            //un objet qui permet de stocker les valeurs d'un stagiaire
            stagiaire : {//as obj
                nom : '' ,
                prenom : ''
            },

            listeStagi : []//n arr
        }
    }
    
    //the event has the element's whole info 
    getValue = (event) =>{
        this.setState({
            stagiaire : {...this.state.stagiaire ,[event.target.name] : event.target.value 
            }//copy to not directly mutate the whole state , //if name= nom => nom : e.t.v
    //prenom : prenom 
        });
    } 

    ajouterStagiaire = () => {
        if(this.state.stagiaire.nom != '' && this.state.stagiaire.prenom !='') { //checks if the sta array is full
            this.setState({
                listeStagi : [...this.state.listeStagi , this.state.stagiaire] 
                /* listeStagi: [
                    {nom: "Alice", prenom: "Smith" },
                    { nom: "Bob", prenom: "Johnson" },
                ]                                  */

            });
        }
    }





    render() {
        return (
            <div>
                <table>
                    <tr>
                        <td>Nom</td>
                        <td><input type="text" name="nom" onChange={this.getValue}/></td>
                    </tr>
                    <tr>
                        <td>Prénom</td>
                        <td><input type="text" name="prenom" onChange={this.getValue}/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td><input type="button" value="Ajouter" onClick={this.ajouterStagiaire}/></td>
                    </tr>
                </table>

                <b>liste stagiaires</b>
                <table>
                    <thead>
                        <th>Nom</th>
                        <th>Prénom</th>
                    </thead>
                    <tbody>
                        {
                            this.state.listeStagia.map((stg) => {
                                return (
                                    <tr>
                                        <td>{stg.nom}</td>
                                        <td>{stg.prenom}</td>
                                    </tr>
                                );
                            })  
                        }
                    </tbody>
                </table>
            </div>
        );
    }

}
export default Formulaire