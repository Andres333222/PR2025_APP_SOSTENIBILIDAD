import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { NavigationTagsComponent } from '../../shared/navigation-tags/navigation-tags.component';
import { SearchFilterComponent } from '../../shared/search-filter/search-filter.component';
import { Router,ActivatedRoute } from '@angular/router';
import { PortalService } from '../../../services/portal.service';
import { YouTubePlayer} from '@angular/youtube-player';
import { DocumentFilterType, DocumentType } from '../../shared/enums/enums';
import { DOCUMENTS_LIST_PAGE_SIZE } from '../../app.constants';
import { SharedService } from '../../../services/share.service';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [PaginationComponent, NavigationTagsComponent, SearchFilterComponent, CommonModule, YouTubePlayer],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss'
})
export class DetalleComponent { 
  private activatedRoute = inject(ActivatedRoute);
  isVideo : boolean = false;
  isYoutubeVideo: boolean = false;
  youtubeApiLoaded = false;
  youtubeVideoId = '';
  publicacionId: number = this.activatedRoute.snapshot.params['id'];
  objDocumento :any = {};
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

  ngOnInit(): void { 
    if(this.publicacionId != 0){
      this.getDocumentById(this.publicacionId) 
    }
    
  }
  getDocumentById(id:number) {
    
    this.portalService.getDocumentById(id).subscribe((response) => {
      this.objDocumento = response;

      this.isVideo = this.objDocumento.documentType == DocumentType.MULTIMEDIA ? true : false;
      if(this.isVideo)
        if(this.objDocumento.videoURL){
          this.youtubeVideoId = this.getYoutubeId(this.objDocumento.videoURL);
          this.loadYoutubeiFrame();
          this.isYoutubeVideo = true;
        } 
        
    })
  }

  loadYoutubeiFrame(){
    if(!this.youtubeApiLoaded) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      this.youtubeApiLoaded = true;
    }
  }
  getYoutubeId(url: any){
    
    var ID = '.';
    if(url){
      
      url = url.replace(/(>|<)/gi,'').split(/(vi\/|v=|\/v\/|youtu\.be\/|\/embed\/)/);
      if(url[2] !== undefined) {
        ID = url[2].split(/[^0-9a-z_\-]/i);
        ID = ID[0];
      }
      else {
        ID = '.';
      }
    }
    return ID;
  }

  
  downloadDocumentFile(documentId: number){
    this.portalService.downloadDocumentFileById(documentId)
      .subscribe((response  ) => {
        let fileName = response.headers.get('content-disposition')?.split(';')[1].split('=')[1];
        this.downLoadFile(response.body, response.body.type , fileName);
      
      });;
    
  }
  downLoadFile(data: any, type: string, fileName: string) {
    let blob:Blob = data as Blob;

    let  a = document.createElement('a');
    a.download=fileName;
    a.href = window.URL.createObjectURL(blob);
    a.click()
  
  }

  getDocuments() {
    
    this.sharedService.setData(this.filterDocuments);
    this._router.navigate(['/']);
  }
}


