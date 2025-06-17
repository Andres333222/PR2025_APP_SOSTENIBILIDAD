import { Component  } from '@angular/core';
import {Router, RouterModule  } from '@angular/router'
import { CommonModule } from '@angular/common'; 
import { PaginationComponent } from '../shared/pagination/pagination.component';
import { NavigationTagsComponent } from '../shared/navigation-tags/navigation-tags.component';
import { SearchFilterComponent } from '../shared/search-filter/search-filter.component';
import { PortalService } from '../../services/portal.service';
import { DocumentFilterType } from '../shared/enums/enums';
import { DOCUMENTS_LIST_PAGE_SIZE } from '../app.constants';
import { SharedService } from '../../services/share.service';

@Component({
  selector: 'app-repositorio',
  standalone: true,
  imports: [RouterModule,PaginationComponent, NavigationTagsComponent, SearchFilterComponent, CommonModule],
  templateUrl: './repositorio.component.html',
  styleUrl: './repositorio.component.scss'
})
export class RepositorioComponent { 
  CURRENT_PAGE: number = 0;
  TOTAL_ITEMS: number = 0; 
  
  documentsList :any[] = [];
  filterDocuments: any = {
    type: DocumentFilterType.ALL_REPOSITORY,
    criteria: '',
    limit: DOCUMENTS_LIST_PAGE_SIZE,
    offset: this.CURRENT_PAGE,
    theme: 0,
    isAdvanced: false,
    advancedFilters: {
      dateType: 0,
      start: null,
      end: null,
      customFilters: [
        {
          logicOperator: "and",
          field: "",
          operator: "",
          value: ""
        }
      ]
    }
  };


  constructor(public _router: Router 
    ,private portalService: PortalService 
    ,private sharedService: SharedService
  ) {
    this.sharedService.data$.subscribe((data) => {
      if(data != null){
        this.filterDocuments = data;
      }
      
    });
  }

  ngOnInit(): void { 
    this.getDocuments() 
  }

  getDocuments() {
 
    this.portalService.getSearchDocuments(this.filterDocuments).subscribe((response) => {
      this.documentsList = response.data;

      this.TOTAL_ITEMS = response.totalRows;
       
    })
  }

  onPageChange(page: number) {
    this.CURRENT_PAGE = page;
    this.filterDocuments.offset=this.CURRENT_PAGE * this.filterDocuments.limit;

    this.getDocuments(); 
  }
}
