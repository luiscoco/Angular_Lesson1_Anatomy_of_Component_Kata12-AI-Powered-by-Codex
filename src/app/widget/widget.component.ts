import { Component, Input, OnInit, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { TreeMetricsService } from '../services/tree-metrics.service';

export type WidgetData = {
  label: string;
  value: number;
  unit: string;
};

@Component({
  selector: 'app-widget',
  standalone: true,
  imports: [NgIf],
  templateUrl: './widget.component.html',
  styleUrl: './widget.component.css'
})
export class WidgetComponent implements OnInit {
  @Input({ required: true }) data!: WidgetData;

  // DI follows the tree upward: this leaf grabs the provider from its parent branch.
  private readonly metrics = inject(TreeMetricsService);

  statusMessage = '';
  events: string[] = [];

  ngOnInit(): void {
    // Lifecycle starts at the leaves after the parent node creates them.
    this.record('Widget OnInit: leaf node starts after parent input is set.');
  }

  flashFromParent(): void {
    // ViewChild allows the parent to reach down to a specific child node.
    this.statusMessage = 'Parent reached this widget via ViewChild.';
  }

  get metricsId(): number {
    return this.metrics.id;
  }

  private record(message: string): void {
    this.events = [...this.events, message];
  }
}
