import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // Add this import
import { PublicRoutingModule } from './public-routing.module';
import { PublicComponent } from './public.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';


@NgModule({
  declarations: [
    PublicComponent,
    ForgotPasswordComponent
  ],
  imports: [
    CommonModule,
    FormsModule,  // Add this line
    PublicRoutingModule
  ]
})
export class PublicModule { }
