import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

 reactiveform!: FormGroup
 showpasswordfield:boolean = false

 constructor(private fb : FormBuilder){}

 ngOnInit() : void {
  this.reactiveform = this.fb.group({
    name : ['',[Validators.required]],
    email :['',[Validators.required ,Validators.email]],
    enablepassword : [false],
    password:['']
  });
 

 this.reactiveform.get('enablepassword')?.valueChanges.subscribe(checked =>{
   const passwordcontrol = this.reactiveform.get('password')

   if(checked){
    this.showpasswordfield = true
    passwordcontrol?.setValidators([Validators.required,Validators.minLength(6)])
   }
   else{
    this.showpasswordfield = false;
    passwordcontrol?.clearValidators();
    passwordcontrol?.setValue('')
   }

   passwordcontrol?.updateValueAndValidity()
 
 
  })

 }



 submitform(){
  console.log(this.reactiveform.value);
 }

}
