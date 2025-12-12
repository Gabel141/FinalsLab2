import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
 selector: 'app-water-analysis',
 imports: [CommonModule, FormsModule],
 templateUrl: './water-analysis.html',
 styleUrl: './water-analysis.css',
})
export class WaterAnalysis {


 title = signal('Water Analysis');


 analysisDate = signal('');
 sourceAddress = signal('');
 waterStatus = signal('');
 reportRemarks = signal('');


 records: any[] = [];
  constructor(private firestore: Firestore) {
 const recordsCollection = collection(this.firestore, 'water_analysis_records');
 collectionData(recordsCollection, { idField: 'id' })
 .subscribe(data => {
 this.records = data;
 });
 }
  addRecord() {
   const date = this.analysisDate();
   const address = this.sourceAddress();
   const status = this.waterStatus();
   const remarks = this.reportRemarks();
   if (date && address && status && remarks) {
     const recordsCollection = collection(this.firestore, 'water_analysis_records');
     addDoc(recordsCollection, {date, address, status, remarks})
   }
   this.analysisDate.set('');
   this.sourceAddress.set('');
   this.waterStatus.set('');
   this.reportRemarks.set('');
 }


 deleteRecord(id: string) {
   const recordDoc = doc(this.firestore, `water_analysis_records/${id}`);
   deleteDoc(recordDoc);
 }
  updateRecord(id: string, newDate: string, newAddress: string, newStatus: string, newRemarks: string) {
   const recordDoc = doc(this.firestore, `water_analysis_records/${id}`);
   updateDoc(recordDoc, {date: newDate, address: newAddress, status: newStatus, remarks: newRemarks});
 }
}


