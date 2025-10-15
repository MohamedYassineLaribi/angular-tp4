import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { ActivatedRoute,Router} from '@angular/router';
import { Classification } from '../model/classification';

@Component({
  standalone: true,
  selector: 'app-update-etudiant',
  imports: [CommonModule, FormsModule],
  templateUrl: './update-etudiant.html',
  styles: ``
})
export class UpdateEtudiant implements OnInit {
currentEtudiant=new Etudiant(); 
classifications! : Classification[]; 
updatedClassId! : number;
constructor(private activatedRoute: ActivatedRoute, private etudiantService: EtudiantService, private router: Router) {}
  ngOnInit(): void {
    this.classifications = this.etudiantService.listeClassifications();
    this.currentEtudiant = this.etudiantService.consulterEtudiant(this.activatedRoute.snapshot.params['id']);
    console.log(this.currentEtudiant);
    this.updatedClassId = this.currentEtudiant.classification ? this.currentEtudiant.classification.idClass : 0;
  }

  updateEtudiant(){
    if(this.currentEtudiant){
      this.currentEtudiant.classification = this.etudiantService.consulterClassification(this.updatedClassId);
      this.etudiantService.updateEtudiant(this.currentEtudiant);
      // revenir à la liste
      this.router.navigate(['/etudiants']);
    }
  }



}
