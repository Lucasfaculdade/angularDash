import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';
import { MatCardModule } from '@angular/material/card';
import { Chart, ChartConfiguration, ChartOptions, registerables } from 'chart.js';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ CommonModule, MatCardModule, NgChartsModule ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.component.css'
})

export class Dashboard {
  isBrowser = false;

  lineChartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  lineChartData = {
    datasets:[
      { data: [65,59,80,81,56,55], label: 'Vendas' }
    ],
  };
  lineChartOptions: ChartOptions = {
    responsive: true
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    if(this.isBrowser) {
      Chart.register(...registerables);
    }
  }
}
