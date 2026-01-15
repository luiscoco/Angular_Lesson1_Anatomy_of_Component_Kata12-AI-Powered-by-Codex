import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';
import { WidgetComponent, WidgetData } from '../widget/widget.component';
import { TreeMetricsService } from '../services/tree-metrics.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [WidgetComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  providers: [TreeMetricsService]
})
export class DashboardComponent implements OnInit, AfterViewInit {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) note!: string;
  @Input({ required: true }) widgetData!: WidgetData;

  @ViewChild(WidgetComponent) widget?: WidgetComponent;

  // DI scopes to this branch: every descendant gets the same service instance.
  private readonly metrics = inject(TreeMetricsService);

  events: string[] = [];

  ngOnInit(): void {
    // Lifecycle moves top-down: parents initialize before their children.
    this.record('Dashboard OnInit: branch node is ready before children render.');
  }

  ngAfterViewInit(): void {
    // ViewChild works once the branch has its child nodes in the view.
    this.record('Dashboard AfterViewInit: parent can now reach its child node.');
    queueMicrotask(() => this.widget?.flashFromParent());
  }

  get metricsId(): number {
    return this.metrics.id;
  }

  private record(message: string): void {
    this.events = [...this.events, message];
  }
}
