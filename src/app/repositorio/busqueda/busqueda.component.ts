import { Component, inject,   OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router'
import { CommonModule } from '@angular/common'; 
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { NavigationTagsComponent } from '../../shared/navigation-tags/navigation-tags.component';
import { SearchFilterComponent } from '../../shared/search-filter/search-filter.component';
import { PortalService } from '../../../services/portal.service'; 
import { Subscription } from 'rxjs';
import { DOCUMENTS_LIST_PAGE_SIZE } from '../../app.constants';
import { SharedService } from '../../../services/share.service';
import { DocumentFilterType } from '../../shared/enums/enums';

@Component({
  selector: 'app-repositorio',
  standalone: true,
  imports: [RouterModule, PaginationComponent, NavigationTagsComponent, SearchFilterComponent, CommonModule],
  templateUrl: './busqueda.component.html',
  styleUrl: './busqueda.component.scss'
})
export class BusquedaComponent implements OnInit, OnDestroy {
  private routeSubscription!: Subscription;
  private activatedRoute = inject(ActivatedRoute);  
  CURRENT_PAGE: number = 0;
  TOTAL_ITEMS: number = 0;
  documentsList :any[] = [];
  type: number = this.activatedRoute.snapshot.params['type'];
  criteria: string = this.activatedRoute.snapshot.params['criteria'];

  filterDocuments: any = {
    type: +this.type,
    criteria: this.criteria,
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
  }
 
  constructor(public _router: Router  
    , private portalService: PortalService
    , private sharedService: SharedService
  ) {
     
  }  

  ngOnInit() { 
    this.routeSubscription = this.activatedRoute.params.subscribe(params => {
      const tipo = params['type'];  
      const criterio = params['criteria']; 
      
      this.filterDocuments.type = +tipo;
      
      if(tipo == DocumentFilterType.THEMES){
        
        this.filterDocuments.isAdvanced = false;
        this.filterDocuments.criteria = "";
        this.filterDocuments.theme = +criterio;
        
      }else{ 
        this.filterDocuments.criteria = criterio;
        
      }
      
      this.getDocuments()
    });    
  }

  getDocuments() {
    
    this.portalService.getSearchDocuments(this.filterDocuments).subscribe((response) => {
      this.documentsList = response.data;

      this.TOTAL_ITEMS = response.totalRows;
      
      if(this.type == DocumentFilterType.THEMES){
        
        this.filterDocuments.criteria = "";
        this.filterDocuments.theme = this.criteria;
        this.filterDocuments.type = +this.type;
        
      }else{ 
        this.filterDocuments.criteria = this.criteria;
        this.filterDocuments.theme = 0;
        this.filterDocuments.type = +this.type;
      }

      
    })
  }

  searchDocuments( ) { 
    this.filterDocuments.type = DocumentFilterType.ALL_REPOSITORY;
    this.sharedService.setData(this.filterDocuments);
    this._router.navigate(['/']);
  }

  
  ngOnDestroy() {
    // Importante desuscribirse para evitar memory leaks
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  onPageChange(page: number) {
    this.CURRENT_PAGE = page;
    this.filterDocuments.offset=this.CURRENT_PAGE * this.filterDocuments.limit;

    this.getDocuments(); 
  }
}
