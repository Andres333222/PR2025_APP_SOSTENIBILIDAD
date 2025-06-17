import { Component } from '@angular/core';
import { RequestStatus, UserRole } from '../../shared/enums/enums';
import { AuthService } from '../../../services/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RecaptchaFormsModule, RecaptchaModule, RecaptchaV3Module, ReCaptchaV3Service } from 'ng-recaptcha';
import { environment } from '../../../environments/environment';
import { Modal } from 'flowbite';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RecaptchaModule, RecaptchaFormsModule, RecaptchaV3Module],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.scss'
})
export class RegistroComponent { 
    // @ts-ignore
  public userForm: FormGroup;
  public loading = false;
  public cmsURL = environment.cmsUrl;
  public recoverUrl = environment.recoverUrl;
  public successRegister = false
  public modalRegisterMsg = ''

  constructor(private authService: AuthService  
    , private formBuilder: FormBuilder
    , private recaptchaV3Service: ReCaptchaV3Service
  ) {
    
  }
  ngOnInit(): void {
    this.userForm = this.createForm();
  }

  createForm() {

    return this.formBuilder.group({ 
      Name: ['', [Validators.required]],
      LastName: ['', [Validators.required]], 
      Email: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}')]],
      FlagTyC: [false, [Validators.requiredTrue]],
      FlagDatosPersonales: [false, [Validators.requiredTrue]]
    });

  }

  validarCaptcha() {

    this.userForm.markAllAsTouched();
    if (this.userForm.valid) {
      this.loading = true;

      this.recaptchaV3Service.execute('importantAction').subscribe((token: string) => {
        this.authService.authCaptcha(token).subscribe((response) => {
          var flagCaptcha = response;

          if (flagCaptcha) {
            this.createUser();
          } else {
            this.loading = false;
            //this.toastr.error('No puede registrar el reclamo, ya que no ha superado la validación Captcha.');
          }
        });

      });
    }

  }
  createUser() {
    const $targetEl = document.getElementById('register-modal');
    const modal = new Modal($targetEl);
    this.userForm.markAllAsTouched();
    this.successRegister = false;

    if (this.userForm.valid) {
      this.loading = true;
      var objRegistro = this.userForm.value;

      objRegistro.role = UserRole.ExternalUser;
      objRegistro.requestStatus= RequestStatus.Pending,
      objRegistro.isActive = true;

      this.authService.createUser(objRegistro).subscribe((response) => {
        this.successRegister = true;
        this.modalRegisterMsg = 'Registro exitoso'
        this.loading = false;
        modal.show();
        setTimeout(()=>{
          modal.hide();
        }, 2000);
        //TODO: mensaje de exito
      
      })
    }
  
  }
}
