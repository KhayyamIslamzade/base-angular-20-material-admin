import { SelectionModel } from '@angular/cdk/collections';
import { NestedTreeControl } from '@angular/cdk/tree';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { combineLatest, Observable, ReplaySubject, Subscription, throwError } from 'rxjs';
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
})
export class PermissionSelectComponent implements OnInit {
  data: IPermissionGroup[] = [];
  list: IListItem[] = [];

  selectedIds$ = new ReplaySubject<string[]>(1);

  @Input() set selecteds(value: string[] | null) {
    this.selectedIds$.next(value ?? []);
  }
  @Output() onChange: EventEmitter<IPermission[]> = new EventEmitter<IPermission[]>();
  constructor(private permissionService: PermissionService, public dialog: MatDialog) {}
  checkboxSelection = new SelectionModel<IListItem>(true);
  treeControl = new NestedTreeControl<IListItem>((node: any) => node.children);
  dataSource = new MatTreeNestedDataSource<IListItem>();

  loading: boolean = false;
  @ViewChild('tree') tree: any;

  // stream that loads and maps permissions once
  permissionsReady$: Observable<IPermissionGroup[]> = null;
;
  hasChild = (_: number, node: IListItem) => !!node.children && node.children.length > 0;
  ngOnInit(): void {
  this.permissionsReady$ = this.fetchPermissions().pipe(shareReplay(1));

    // this.fetchPermissions().subscribe(() => {
    //   this.setSelected(this.selecteds);
    // });

    // when both tree is ready and selected ids are provided, apply selection
    combineLatest([this.permissionsReady$, this.selectedIds$])
      .pipe(take(1)) // apply once initially; remove take(1) if you want to re-apply on every input change
      .subscribe(([_, ids]) => this.setSelected(ids));
  }

  setSelected(selecteds: string[] | null) {
    const permissions: IListItem[] = [];

    this.list.forEach((e) => {
      e?.children?.forEach((element) => {
        permissions.push(element);
      });
    });

    const selectedPermissions = permissions.filter(
      (e) => e.id && selecteds?.includes(e.id) && e.type == 'permission'
    );

    selectedPermissions.forEach((element) => {
      console.log('🚀 ~ PermissionSelectComponent ~ setSelected ~ element:', element);
      this.checkboxSelection.toggle(element);
    });
  }
  _onChange(node: IListItem) {
    this.checkboxSelection.toggle(node);
    const selecteds = this.checkboxSelection.selected;

    let flatPermissions: IPermission[] = [];
    this.data.forEach((e) => {
      flatPermissions = [...flatPermissions, ...e.permissions!];
    });
    const selectedPermissions = flatPermissions.filter((e) =>
      selecteds.some((x) => x.id == e.keyword)
    );
    this.onChange.emit(selectedPermissions);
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

  fetchPermissions() {
    return this.getPermissions().pipe(
      tap((data) => {
        this.data = data;

        const tree = this.mapPermissionsToListItem(this.data);
        this.list = tree;
        this.dataSource.data = this.list;
        this.treeControl.dataNodes = this.dataSource.data;
      })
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
}
