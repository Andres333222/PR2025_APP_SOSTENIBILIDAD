import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { PortalService } from '../../../services/portal.service';
import { DocumentFilterType } from '../enums/enums';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'search-filter',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './search-filter.component.html',
  styleUrl: './search-filter.component.scss'
})
export class SearchFilterComponent {
  expand : boolean = false;
  documentsList :any[] = [];
  operatorsList :any[] = [];
  selectedOperator: string ="";
  fieldList :any[] = [];
  selectedField : string ="";
  logicList :any[] = [];
  selectedLogic : string ="";
  DOCUMENTS_LIST_PAGE_SIZE:number = 10;
  @Input()  filterDocuments: any;

  @Output("getDocuments") getDocuments: EventEmitter<any> = new EventEmitter();

  constructor(private portalService: PortalService) {
    
  }

  ngOnInit(): void {
    this.getConfiguration()
  }

  searchDocuments( ) { 
    this.filterDocuments.isAdvanced = false;
    this.filterDocuments.type = DocumentFilterType.ALL_REPOSITORY;
    this.getDocuments.emit(this.filterDocuments);
  }

  advancedSearchDocuments( ) { 
    this.filterDocuments.isAdvanced = true;
    this.filterDocuments.criteria = "";
    this.filterDocuments.type = DocumentFilterType.ADVANCED_FILTER;
    this.filterDocuments.offset = 0;
    this.getDocuments.emit(this.filterDocuments);
  }

  getConfiguration(){
    this.portalService.getConfiguration().subscribe((response) => {
      this.operatorsList = response.operators;
      this.fieldList = response.fields;
      this.logicList = response.logicOperators;
    })
  }

  addFilter(){
    this.filterDocuments.advancedFilters.customFilters.push(
      {
        logicOperator: "",
        field: "",
        operator: "",
        value: ""
      }
    );
  }

  onKeyDown(event: KeyboardEvent) {
 
    if (event.key === 'Enter') {
      this.searchDocuments();
    }
  }
}
