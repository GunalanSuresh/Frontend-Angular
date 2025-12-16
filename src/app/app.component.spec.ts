import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ReactiveFormsModule } from '@angular/forms';

describe('AppComponent', () => {
  let component : AppComponent
  let fixture : ComponentFixture<AppComponent>

  beforeEach(()=>{
    TestBed.configureTestingModule({
      declarations:[AppComponent],
      imports:[ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges()
  });

  it("shoud be there",() => {
     expect(component).toBeTruthy();
  });


  it("should have form initialized",()=>{
    expect(component.reactiveform).toBeDefined();
    expect(component.reactiveform.get('name')?.value).toBe('')
    expect(component.reactiveform.get('email')?.value).toBe('')
    expect(component.reactiveform.get('enablepassword')?.value).toBe(false)
    expect(component.reactiveform.get('password')?.value).toBe('')
  });

  it("Name is required",()=>{
     const name = component.reactiveform.get('name')
     name?.setValue('')
     expect(name?.valid).toBeFalse()
     expect(name?.errors?.['required']).toBeTrue()
  });

  it("Email is required",()=>{
     const email = component.reactiveform.get('email')
     email?.setValue('')
     expect(email?.valid).toBeFalse()
     expect(email?.errors?.['required']).toBeTrue()

     email?.setValue('Invalid Email')
     expect(email?.valid).toBeFalse()
     expect(email?.errors?.['email']).toBeTrue()

     email?.setValue('abc@gmail.com')
     expect(email?.valid).toBeTrue()

  });

  it("should keep enable password to check password validation",()=>{
    component.reactiveform.get('enablepassword')?.setValue(true)

    const password = component.reactiveform.get('password')
    password?.setValue('')
    password?.updateValueAndValidity();
    expect(password?.valid).toBeFalse()
    expect(password?.errors?.['required']).toBeTrue()

   password?.setValue('123')
   password?.updateValueAndValidity();
   expect(password?.errors?.['minlength']).toBeTruthy();

   password?.setValue('123456')
   password?.updateValueAndValidity();
   expect(password?.valid).toBeTrue()
  });


  it("shpuld reset password validator if checkbox unchecked",()=>{
    component.reactiveform.get('enablepassword')?.setValue(true)
    component.reactiveform.get('enablepassword')?.setValue(false)

    const password = component.reactiveform.get('password')

    expect(password?.validator).toBeNull()
    expect(password?.value).toBe('')

  })



  it("submit form",()=>{
    spyOn(component,"submitform")

    const form = fixture.nativeElement.querySelector('form')
    form.dispatchEvent(new Event('submit'))

    expect(component.submitform).toHaveBeenCalled()
  });

















});
