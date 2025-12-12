import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
 selector: 'app-daily-service-record',
 imports: [CommonModule, FormsModule],
 templateUrl: './daily-service-record.html',
 styleUrl: './daily-service-record.css',
})
export class DailyServiceRecord {


 title = signal('Daily Service Records');


 patientName = signal('');
 patientAge = signal<number | null>(null);
 patientGender = signal('');
 sicknessDiagnosed = signal('');
 treatmentProvided = signal('');
 attendingPhysician = signal('');
 recordDate = signal('');


 records: any[] = [];
  constructor(private firestore: Firestore) {
 const recordsCollection = collection(this.firestore, 'daily_service_records');
 collectionData(recordsCollection, { idField: 'id' })
 .subscribe(data => {
 this.records = data;
 });
 }
  addRecord() {
   const name = this.patientName();
   const age = this.patientAge();
   const gender = this.patientGender();
   const sickness = this.sicknessDiagnosed();
   const treatment = this.treatmentProvided();
   const physician = this.attendingPhysician();
   const date = this.recordDate();
   if (name && age && gender && sickness && treatment && physician && date) {
     const recordsCollection = collection(this.firestore, 'daily_service_records');
     addDoc(recordsCollection, {name, age, gender, sickness, treatment, physician, date})
   }
   this.patientName.set('');
   this.patientAge.set(null);
   this.patientGender.set('');
   this.sicknessDiagnosed.set('');
   this.treatmentProvided.set('');
   this.attendingPhysician.set('');
   this.recordDate.set('');
 }


 deleteRecord(id: string) {
   const recordDoc = doc(this.firestore, `daily_service_records/${id}`);
   deleteDoc(recordDoc);
 }
  updateRecord(id: string, newName: string, newAge: number, newGender: string, newSick: string, newTreat: string, newPhys: string, newDate: string) {
   const recordDoc = doc(this.firestore, `daily_service_records/${id}`);
   updateDoc(recordDoc, {name: newName, age: newAge, gender: newGender, sickness: newSick, treatment: newTreat, physician: newPhys, date: newDate});
 }


}
