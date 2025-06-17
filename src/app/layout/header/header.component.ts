import { Component } from '@angular/core';
import { Router, NavigationStart, RouterLink, RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { PortalService } from '../../../services/portal.service';
import { DiscoverType, DocumentFilterType } from '../../../app/shared/enums/enums';
import { CommonModule } from '@angular/common';
import { Drawer } from 'flowbite';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink,RouterLinkWithHref, RouterLinkActive,CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  sectionDiscoverList :any[] = [];
  menuAuthorsList: any[] = [];
  menuDatesList: any[] = [];
  menuTagsList: any[] = [];
  DocumentFilterType: any = DocumentFilterType;

  constructor(private portalService: PortalService,
    private router: Router
  ) {
    this.sectionDiscoverList = [];
  }

  ngOnInit(): void { 
    this.getSectionDiscover();
    
    this.router.events.subscribe(event =>{
      if (event instanceof NavigationStart){
        const $targetEl = document.getElementById('drawer-example');
        const drawer = new Drawer($targetEl);
        drawer.hide();
      }
   })
  }

  openDrawer() {
    const $targetEl = document.getElementById('drawer-example');
    const drawer = new Drawer($targetEl);
    drawer.show();
  }

  getSectionDiscover() {
    
    this.portalService.getSectionDiscover().subscribe((response) => {
      this.sectionDiscoverList = response.data;
    
      this.menuAuthorsList = this.sectionDiscoverList.filter(item => item.tipo  === DiscoverType.AUTOR).sort((a, b) => a.valor.localeCompare(b.valor));
      this.menuDatesList = this.sectionDiscoverList.filter(item => item.tipo  === DiscoverType.FECHA).sort((a, b) => b.valor - a.valor);
 
      this.menuTagsList = this.sectionDiscoverList.filter(item => item.tipo  === DiscoverType.TAGS).sort((a, b) => a.valor.localeCompare(b.valor));
      
    })
  }
}
