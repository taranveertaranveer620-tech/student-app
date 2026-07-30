import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { AddNewTaskComponent } from './components/add-new-task/add-new-task.component';
import { TaskModelComponent } from './task.model/task.model.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    AddNewTaskComponent,
    TaskModelComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
