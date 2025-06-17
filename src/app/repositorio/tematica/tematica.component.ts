import { Component  } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { NavigationTagsComponent } from '../../shared/navigation-tags/navigation-tags.component';
import { SearchFilterComponent } from '../../shared/search-filter/search-filter.component';
import { Router,RouterModule } from '@angular/router';
import { PortalService } from '../../../services/portal.service';
import { DocumentFilterType } from '../../shared/enums/enums';
import { DOCUMENTS_LIST_PAGE_SIZE } from '../../app.constants';
import { SharedService } from '../../../services/share.service';

@Component({
  selector: 'app-tematica',
  standalone: true,
  imports: [RouterModule, PaginationComponent, NavigationTagsComponent, SearchFilterComponent, CommonModule],
  templateUrl: './tematica.component.html',
  styleUrl: './tematica.component.scss'
})
export class TematicaComponent { 
  THEMES_DOCUMENTS_LIST_PAGE_SIZE:number = 4;
  themesList :any[] = [];
  documentsList :any[] = [];
  filterDocuments: any = {
    type: DocumentFilterType.ALL_REPOSITORY,
    criteria: '',
    limit: DOCUMENTS_LIST_PAGE_SIZE,
    offset: 0,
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
  }
 

  constructor(public _router: Router  
    ,private portalService: PortalService
    ,private sharedService: SharedService
  ) {
    
  }

  getDocuments() {
    
    this.sharedService.setData(this.filterDocuments);
    this._router.navigate(['/']);
  }
  
  ngOnInit(): void {  
    this.getThemes(this.THEMES_DOCUMENTS_LIST_PAGE_SIZE)
  }

  getThemes(pageSize:number) {
    
    this.portalService.getThemes(pageSize).subscribe((response) => {
      this.themesList = response.data;
    })
  }

  seeAllDocuments(themeId:number){
    this._router.navigate([`/busqueda/${DocumentFilterType.THEMES}/${themeId}`]);
    //type = 2, theme = id del tema, isadvanced=false
  }

  
}
