import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
 selector: 'app-rabies-case',
 imports: [CommonModule, FormsModule],
 templateUrl: './rabies-case.html',
 styleUrl: './rabies-case.css',
})
export class RabiesCase {


 title = signal('Rabies Case Records');


 patientName = signal('');
 patientAge = signal<number | null>(null);
 patientGender = signal('');
 treatmentProvided = signal('');
 recordDate = signal('');
 animalType = signal('');
 rabiesStatus = signal('');


 records: any[] = [];
  constructor(private firestore: Firestore) {
 const recordsCollection = collection(this.firestore, 'rabies_cases');
 collectionData(recordsCollection, { idField: 'id' })
 .subscribe(data => {
 this.records = data;
 });
 }
  addRecord() {
   const date = this.recordDate();
   const name = this.patientName();
   const age = this.patientAge();
   const gender = this.patientGender();
   const treatment = this.treatmentProvided();
   const type = this.animalType();
   const status = this.rabiesStatus();


   if (name && age && gender && type && treatment && status && date) {
     const recordsCollection = collection(this.firestore, 'rabies_cases');
     addDoc(recordsCollection, {name, age, gender, type, treatment, status, date})
   }
   this.patientName.set('');
   this.patientAge.set(null);
   this.patientGender.set('');
   this.animalType.set('');
   this.treatmentProvided.set('');
   this.rabiesStatus.set('');
   this.recordDate.set('');
 }


 deleteRecord(id: string) {
   const recordDoc = doc(this.firestore, `rabies_cases/${id}`);
   deleteDoc(recordDoc);
 }
  updateRecord(id: string, newName: string, newAge: number, newGender: string, newType: string, newTreat: string, newStatus: string, newDate: string) {
   const recordDoc = doc(this.firestore, `rabies_cases/${id}`);
   updateDoc(recordDoc, {name: newName, age: newAge, gender: newGender, type: newType, treatment: newTreat, status: newStatus, date: newDate});
 }
}
