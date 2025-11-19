import { Component, NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppRoutingModule } from "./app.routes";

import { App } from "./app";
import { Topbar } from "./core/topbar/topbar";
import { Sidenav } from "./core/sidenav/sidenav";
import { Dashboard } from "./pages/dashboard/dashboard";
import { Users } from "./pages/users/users";
import { Settings } from "./pages/settings/settings";

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterOutlet } from "@angular/router";
import { CommonModule } from "@angular/common";


@Component({
   selector: 'app-root',
   standalone: true,
   imports: [
         CommonModule,
         RouterOutlet,
         MatSidenavModule,
         MatToolbarModule,
         MatIconModule,
         MatListModule,
         MatButtonModule,
         Topbar,
         Sidenav
   ],
   templateUrl: './app.component.html',
   styleUrls: ['./app.component.css']
})
export class AppModule { }