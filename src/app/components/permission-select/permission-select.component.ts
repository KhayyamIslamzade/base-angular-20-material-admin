import { SelectionModel } from '@angular/cdk/collections';
import { NestedTreeControl } from '@angular/cdk/tree';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { combineLatest, Observable, of, ReplaySubject, Subscription, throwError } from 'rxjs';
import { tap, map, catchError, finalize, shareReplay, take } from 'rxjs/operators';
import { IPermission } from 'src/app/core/interfaces/IPermission';
import { IPermissionGroup } from 'src/app/core/interfaces/IPermissionGroup';
import { PermissionService } from 'src/app/services/permission.service';
import * as _ from 'underscore';

type ListItemType = 'group' | 'permission';
interface IListItem {
  id: string;
  name: string;
  children?: IListItem[];
  type: ListItemType;
}

@Component({
  selector: 'app-permission-select',
  templateUrl: './permission-select.component.html',
  styleUrls: ['./permission-select.component.scss'],
  standalone: false,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PermissionSelectComponent),
      multi: true,
    },
  ],
})
export class PermissionSelectComponent implements OnInit, ControlValueAccessor {
  data: IPermissionGroup[] = [];
  list: IListItem[] = [];

  checkboxSelection = new SelectionModel<IListItem>(true);
  treeControl = new NestedTreeControl<IListItem>((node: any) => node.children);
  dataSource = new MatTreeNestedDataSource<IListItem>();

  loading: boolean = false;
  @ViewChild('tree') tree: any;

  // internal value (e.g., string[] of keywords)
  value: string[] = [];

  dataLoaded = false; // permissions are loaded?
  nodeIndex = new Map<string, IListItem>(); // keyword -> node (leaf only)

  constructor(private permissionService: PermissionService, public dialog: MatDialog) {}

  // CVA hooks
  onChange: (val: string[]) => void = () => {};
  onTouched: () => void = () => {};

  // called by Angular when form value changes externally
  writeValue(val: string[] | null): void {
    this.value = Array.isArray(val) ? [...val] : [];
  }

  registerOnChange(fn: (val: string[]) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  hasChild = (_: number, node: IListItem) => !!node.children && node.children.length > 0;
  ngOnInit(): void {
    this.fetchPermissions().subscribe(() => {
      this.syncSelectionIfReady();
    });
  }
  syncSelectionIfReady() {
    if (!this.dataLoaded || !this.value) return;

    this.setSelectedCheckboxes(this.value);
  }
  setSelectedCheckboxes(selecteds: string[]) {
    // Clear previous selection
    this.checkboxSelection.clear();

    // Select all permission nodes that match current value
    const toSelect: IListItem[] = [];
    for (const id of selecteds) {
      const node = this.nodeIndex.get(id);
      if (node) toSelect.push(node);
    }
    if (toSelect.length) this.checkboxSelection.select(...toSelect);
  }
  _onValueChange(node: IListItem) {
    this.checkboxSelection.toggle(node);

    // Recompute selected keywords from SelectionModel
    const selectedKeywords = this.checkboxSelection.selected
      .filter((n) => n.type === 'permission')
      .map((n) => n.id);

    // Update internal + notify form
    this.value = [...selectedKeywords];
    this.onChange(this.value);
    this.onTouched();
  }

  fetchPermissions() {
    this.dataLoaded = false;
    return this.getPermissions().pipe(
      tap((data) => {
        this.data = data;

        const tree = this.mapPermissionsToListItem(this.data);
        this.list = tree;
        this.dataSource.data = this.list;
        this.treeControl.dataNodes = this.dataSource.data;

        this.nodeIndex.clear();
        for (const group of this.dataSource.data) {
          group.children?.forEach((child) => {
            if (child.type === 'permission') this.nodeIndex.set(child.id, child);
          });
        }
        this.dataLoaded = true;
      })
    );
  }
  getPermissions() {
    return this.permissionService.getAll().pipe(
      map((response: any) => {
        const result = response.result as Array<object>;

        return result.map((e: any) => {
          return {
            id: e['id'],
            label: e['label'],
            description: e['description'],
            permissions: (e['permissions'] as Array<object>).map((c: any) => {
              return {
                keyword: c['keyword'],
                visibleLabel: c['visibleLabel'],
                description: c['description'],
                isAssignable: c['isAssignable'],
              } as IPermission;
            }),
          } as IPermissionGroup;
        });
      }),
      catchError((err) => {
        return throwError(() => err);
      }),
      finalize(() => {})
    );
  }
  mapPermissionsToListItem(data: IPermissionGroup[]) {
    let tree: IListItem[] = [];

    tree = data.map((permissionGroup) => {
      const children = permissionGroup.permissions?.map((c) => {
        return {
          id: c.keyword,
          name: c.visibleLabel,
          type: 'permission',
        } as IListItem;
      });

      return {
        id: permissionGroup.id,
        name: permissionGroup.label,
        type: 'group',
        children: children,
      };
    });
    return tree;
  }
  flattenChildren(items: IListItem[]): IListItem[] {
    const result: IListItem[] = [];

    const recurse = (list: IListItem[]) => {
      for (const item of list) {
        if (item.children && item.children.length > 0) {
          result.push(...item.children);
        }
      }
    };

    recurse(items);
    return result;
  }
}
