import { Component, Input } from '@angular/core';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'app-accessible-table',
  templateUrl: './accessible-table.component.html',
  styleUrls: ['./accessible-table.component.scss']
})
export class AccessibleTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() caption = '';
  @Input() striped = true;
  @Input() bordered = true;
  @Input() responsive = true;
  @Input() loading = false;
  @Input() emptyMessage = 'No data available';

  getTableClass(): string {
    const classes = ['table'];
    
    if (this.striped) classes.push('table-striped');
    if (this.bordered) classes.push('table-bordered');
    
    return classes.join(' ');
  }

  getCellClass(column: TableColumn): string {
    const classes = [];
    
    if (column.align && column.align !== 'left') {
      classes.push(`text-${column.align}`);
    }
    
    return classes.join(' ');
  }

  getColumnWidth(column: TableColumn): string | null {
    return column.width || null;
  }

  getSortIcon(column: TableColumn): string {
    if (!column.sortable) return '';
    return 'bi bi-arrow-down-up';
  }

  onSort(column: TableColumn): void {
    if (column.sortable) {
      // Sorting logic would be implemented here
      console.log(`Sorting by ${column.key}`);
    }
  }

  trackByRow(index: number, row: any): any {
    return row.id || index;
  }

  trackByColumn(index: number, column: TableColumn): string {
    return column.key;
  }
}
