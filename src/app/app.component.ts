import { Component } from '@angular/core';
import { RouterOutlet, Router, ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { NgClass } from '@angular/common';  
import { RecaptchaV3Module } from "ng-recaptcha";
import { GoogleTagManagerService } from 'angular-google-tag-manager';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent,FooterComponent, NgClass,RecaptchaV3Module],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'Asbanc Repositorio';

  constructor(public _router: Router , private gtmService: GoogleTagManagerService
  ) {
    this.gtmService.addGtmToDom();
  }

  ngOnInit(): void { 
    initFlowbite(); 
  }
 
}
