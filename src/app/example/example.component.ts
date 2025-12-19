import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
//import{StudentComponent} from './student/student.component';

@Component({
  selector: 'app-example',
  imports: [FormsModule],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css'
})
export class ExampleComponent {
 num:number=100;
  Name:string="amal";
  check:boolean=true;
  display(){
    return "welcome..."+this.Name;
   

  }
   buttonstatus="button not clicked";
   displaystatus(){
    this.buttonstatus="button clicked";
   }
   //msg="";
   //check : boolean=false;
  //display (){
    //this.check=false;
  //}

  //stlist=[
   // {id:1,name:'anu',mark:66},
     //   {id:1,name:'amal',mark:222},
    //{id:1,name:'soan',mark:333},

 // ]
 today=new Date().getDate();
    }
  

