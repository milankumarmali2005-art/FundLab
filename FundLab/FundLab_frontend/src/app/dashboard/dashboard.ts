import { Component, OnInit } from '@angular/core';
import { Apicall } from '../services/apicall';
import { FormsModule } from '@angular/forms';
import { SaveCredentials } from '../services/save-credentials';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  userid: any;
  mainData: any=[];
  tableData: any = []; 
  searchstr: string = '';
  // New array to hold the dynamic column names
  columns: string[] = [];
constructor(private apicall: Apicall, private sc : SaveCredentials , private router: Router){}
 ngOnInit(){

        

    this.apicall.schemes().subscribe((data)=>{
      //console.log(data);

      this.mainData = data; 
      this.tableData = this.mainData;
          
          // If we got data, extract the keys from the first row to use as headers
          if (this.tableData.length > 0) {
            this.columns = Object.keys(this.tableData[0]);
          }
    }) ;
    
    
 }

 search(){
 // this.tableData = this.mainData;

  const item = this.searchstr.toLowerCase();

  this.tableData=this.mainData.filter((row: any) => row.scheme_name.toLowerCase().includes(item)
    );
 }
 goToInvest(scheme: any) {
  this.router.navigate(['/invest'], { state: { data: scheme } });
}
}

