import { Injectable } from '@angular/core';
import { Etudiant } from '../model/etudiant.model';
import { Classification } from '../model/classification';
@Injectable({
  providedIn: 'root'
})
export class EtudiantService {
  etudiants : Etudiant[];
  etudiant! : Etudiant;
  classifications:Classification[];
  constructor() {
    this.classifications=[
      {idClass : 1, nomClass : "Redoublant"},
      {idClass : 2, nomClass : "Admis"},
      {idClass : 3, nomClass : "Recalé"}
    ];
this.etudiants = [
  {idEtudiant : 1, nomEtudiant : "Doe", prenomEtudiant : "John", classe : "DSI23", moyenne : 15.5, dateNaissance : new Date("2000-05-15"), classification : this.classifications[1]},
  {idEtudiant : 2, nomEtudiant : "Smith", prenomEtudiant : "Jane", classe : "DSI31", moyenne : 14.0, dateNaissance : new Date("1999-08-22"), classification : this.classifications[1]},
  {idEtudiant : 3, nomEtudiant : "Brown", prenomEtudiant : "Charlie", classe : "DSI21", moyenne : 16.2, dateNaissance : new Date("2001-11-30"), classification : this.classifications[1]},
  {idEtudiant : 4, nomEtudiant : "Johnson", prenomEtudiant : "Emily", classe : "DSI23", moyenne : 12.5, dateNaissance : new Date("2000-02-10"), classification : this.classifications[2]},
  {idEtudiant : 5, nomEtudiant : "Davis", prenomEtudiant : "Michael", classe : "DSI31", moyenne : 9.8, dateNaissance : new Date("1998-07-05"), classification : this.classifications[0]}
];
 }
 listeEtudiants():Etudiant[] {
return this.etudiants;
}
ajouterEtudiant(etud: Etudiant){
this.etudiants.push(etud);
}
supprimerEtudiant(etud: Etudiant){
  const index = this.etudiants.indexOf(etud, 0);
  if (index > -1) {
    this.etudiants.splice(index, 1);
  }

}


consulterEtudiant(id:number): Etudiant  {
  this.etudiant= this.etudiants.find(e => e.idEtudiant == id)!;
  return this.etudiant;
}
trierEtudiants(){
      this.etudiants = this.etudiants.sort((n1,n2) => {
        if (n1.idEtudiant! > n2.idEtudiant!) {
            return 1;
        }
       if (n1.idEtudiant! < n2.idEtudiant!) {
            return -1;
        }
      return 0;
    });
    }
    updateEtudiant(etud:Etudiant){
      this.supprimerEtudiant(etud);
      this.ajouterEtudiant(etud);
      this.trierEtudiants();
    }
    listeClassifications():Classification[] {
      return this.classifications;
    } 
    consulterClassification(id:number): Classification  {
      return this.classifications.find(c => c.idClass == id)!;
    }



}