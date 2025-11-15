import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { TokenService } from 'src/app/services/token.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false,
})
export class HeaderComponent implements OnInit {
  isShown = false;
  userImageUrl: string | null = null; // Replace with your API or service URL
  userName = signal<string | null>(null); // Replace with your API or service URL
  @Input() isMenuOpened: boolean = false;
  @Output() isShowSidebar = new EventEmitter<boolean>();
  constructor(
    private tokenService: TokenService,
    private authService: AuthService,
    private router: Router // private serverImagePipe: ServerImagePipe
  ) {}

  // get userName() {
  //   return this.authService.getUserInfo()?.userName;
  // }
  ngOnInit(): void {
    this.userName.set(this.getUserName());
  }
  // get fileSrc() {
  //   let result: string | undefined;
  //   const user = this.authService.getUserInfo();

  //   if (user && user.avatar != null) {
  //     result = this.serverImagePipe.transform(user.avatar?.uniqueFileName);
  //   } else {
  //     result = undefined;
  //   }

  //   return result;
  // }
  get isAvatarExist() {
    // return this.fileSrc && this.fileSrc != undefined && this.fileSrc != null;
    return true;
  }
  onLinkClick() {
    this.isShown = false;
  }
  public openMenu(): void {
    this.isMenuOpened = !this.isMenuOpened;

    this.isShowSidebar.emit(this.isMenuOpened);
  }
  goToProfile() {
    this.router.navigate(['/profile']);
  }
  logout() {
    this.authService.logout();
    this.router.navigate(['/panel/auth']);
  }

  getUserName(): string | null {
    const token = this.tokenService.getToken();
    const userName = this.tokenService.decodeToken(token)?.name;
    return userName ?? null;
  }
}
