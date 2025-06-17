import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable,empty } from 'rxjs'; 
import { environment } from '../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class PortalService {
    constructor(private http: HttpClient) {}
    private baseURL = environment.apiUrl;

  getSectionDiscover(): Observable<any> {
    return this.http.get(`${this.baseURL}/api/public/section/discover`);
  }

  getConfiguration(): Observable<any> {
    return this.http.get(`${this.baseURL}/api/public/configuration`);
  }

  getThemes(pageSize:number): Observable<any> {
    if (pageSize != null) {
      return this.http.get(`${this.baseURL}/api/public/themes/documents?pageSize=${pageSize}` );
    } else {
      return empty();
    }
  }

  getDocuments(pageSize:number): Observable<any> {
    if (pageSize != null) {
      return this.http.get(`${this.baseURL}/api/public/documents?pageSize=${pageSize}` );
    } else {
      return empty();
    }
  }

  getSearchDocuments(objSearch: any): Observable<any> {
    if (objSearch != null) {
      return this.http.post(`${this.baseURL}/api/public/documents/search` , objSearch);
    } else {
      return empty();
    }
  }

  getDocumentById(id:number): Observable<any> {
    if (id != null) {
      return this.http.get(`${this.baseURL}/api/public/document/${id}` );
    } else {
      return empty();
    }
  }

  downloadDocumentFileById(id:number): Observable<any> {
    if (id != null) {
      return this.http.get(`${this.baseURL}/api/public/document/file/${id}` ,
        {
            observe:'response',
            responseType: 'blob' 
        });
    } else {
      return empty();
    }
  }
}