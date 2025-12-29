import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { About } from './page/about/about';
import { Contact } from './page/contact/contact';
import { Service } from './page/service/service';
import { Digital } from './page/service/digital/digital';
import { Cloud } from './page/service/cloud/cloud';
import { Ai } from './page/service/ai/ai';
import { Cyber } from './page/service/cyber/cyber';

export const routes: Routes = [

    {path : '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'about', component: About} ,
    {path: 'contact',  component: Contact} ,
    {path: 'service', component: Service},
    {path: 'digital', component: Digital}, 
    {path: 'cloud', component: Cloud},
    {path: 'ai', component: Ai},
    {path: 'cyber', component: Cyber}
];
