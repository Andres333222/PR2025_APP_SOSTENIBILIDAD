import { Component } from '@angular/core';
import {Router, RouterModule,ActivatedRoute} from '@angular/router'
import { PortalService } from '../../../services/portal.service';
import { DiscoverType, DocumentFilterType } from '../enums/enums';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'navigation-tags',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navigation-tags.component.html',
  styleUrl: './navigation-tags.component.scss'
})
export class NavigationTagsComponent {
  sectionDiscoverList :any[] = [];
  menuAuthorsList: any[] = [];
  menuDatesList: any[] = [];
  menuTagsList: any[] = [];
  DocumentFilterType: any = DocumentFilterType

  constructor(public _router: Router,private route: ActivatedRoute
            ,private portalService: PortalService, 
  ) {
    this.sectionDiscoverList = [];
  }

  ngOnInit(): void { 
    this.getSectionDiscover();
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
