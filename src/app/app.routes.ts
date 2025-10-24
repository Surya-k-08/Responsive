import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { YSERAComponent } from './ysera/ysera.component';
import { FormComponent } from './form/form.component';
import { DigieventComponent } from './digievent/digievent.component';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './child/child.component';

export const routes: Routes = [
    {path:'',component:HomeComponent,pathMatch:'full'},
    {path:'ysera',component:YSERAComponent,pathMatch:'full'},
    {path:'form',component:FormComponent,pathMatch:'full'},
    {path:'form/:id',component:FormComponent,pathMatch:'full'},
    {path:'digievent',component:DigieventComponent,pathMatch:'full'},
    {path:'parent', component:ParentComponent,pathMatch:'full'},
    {path:'child',component:ChildComponent,pathMatch:'full'}
];
