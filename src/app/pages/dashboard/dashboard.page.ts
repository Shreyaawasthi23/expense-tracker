import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { Chart } from 'chart.js/auto';
// ✅ Import Ionic standalone components
import { IonFab, IonFabButton, IonIcon } from '@ionic/angular/standalone';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonNote
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonNote,
    IonFab,
    IonFabButton,
    IonIcon
  ],
})
export class DashboardPage implements AfterViewInit, OnDestroy {
  private trendChart: Chart | null = null;

  ngAfterViewInit() {
    this.initTrendChart();
  }

  ngOnDestroy() {
    if (this.trendChart) {
      this.trendChart.destroy();
    }
  }

  private initTrendChart() {
    const ctx = document.getElementById('trendChart') as HTMLCanvasElement;
    if (!ctx) return;

    this.trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['OKR', 'BOK', 'OKC', 'OKK', 'OKL', 'OKM', 'OKS', 'OKW', 'OKJ', 'OKB', 'OKN', 'OKS', 'OKB'],
        datasets: [{
          label: 'Team Spending',
          data: [65, 72, 58, 80, 68, 75, 82, 70, 78, 85, 72, 88, 76],
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#8b5cf6',
          pointBorderColor: '#fff',
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#1e293b',
            titleColor: '#fff',
            bodyColor: '#94a3b8',
            borderColor: '#6366f1',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#94a3b8',
              maxRotation: 45,
              minRotation: 45,
              font: { size: 9 }
            },
            grid: {
              display: false
            }
          },
          y: {
            ticks: {
              color: '#94a3b8',
              stepSize: 25
            },
            grid: {
              color: '#334155'
            }
          }
        }
      }
    });
  }
}