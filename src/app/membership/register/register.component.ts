import { Component } from '@angular/core';
import { Customer } from '../models/customer';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
   
  submitted = false;
  locations = ['Pune','Mumbai','Bangalore','Chennai'];
  memberShips = [
                 {value:'G',display:'Gold'},
                 {value:'S',display:'Silver'},
                 {value:'P',display:'Platinum'}
  ];
 
  social =[
             {value:'T',display:'Twitter'},
             {value:'F',display:'Facebook'},
             {value:'B',display:'Blog'},
             {value:'I',display:'Instagram'},
             {value:'L',display:'LinkedIn'}
  ];
 
 
  socialStatus = ['T', 'B'];


  model=new Customer('Niraj','Kumar','niraj.kumar@nihilent.com',8149739840,33,
                     new Date(1989,11,10),this.locations[2],
                     this.memberShips[0].value,
                     false,this.socialStatus);
   constructor() {  }
 
 
  onSubmit(form: any): void {
       this.submitted=true;
       console.log('you submitted value:', form);
  }
 
  showCustomer(form:any){
         return form && form.controls['firstName'] && form.controls['firstName'].value;
  }
 
  showFormControls(form:any){
     return form && form.controls['firstName'] && form.controls['firstName'].value;
  }


}
