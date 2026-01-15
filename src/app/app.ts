import { Component } from '@angular/core';
import { DashboardComponent } from './dashboard/dashboard.component';

@Component({
  selector: 'app-root',
  imports: [DashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  dashboardTitle = 'Component Tree Dashboard';
  dashboardNote = 'Data flows down the tree from App to Dashboard to Widget.';
  widgetData = {
    label: 'Active Users',
    value: 128,
    unit: 'people'
  };
}
