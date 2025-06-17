export class DiscoverType {
    static readonly AUTOR = 1;
    static readonly FECHA = 2;
    static readonly TAGS = 3; 
}


export class DocumentFilterType {
    static readonly ALL_REPOSITORY = 1;
    static readonly THEMES = 2;
    static readonly AUTHOR = 3; 
    static readonly DATE = 4; 
    static readonly LABEL = 5; 
    static readonly ADVANCED_FILTER = 6;
    static readonly SIMPLE_FILTRR = 7;  
}

export class DocumentType {
    static readonly DIGITAL = 1;
    static readonly MULTIMEDIA = 2;
}

export class UserRole {
    static readonly ExternalUser = 4; 
}

export class RequestStatus {
    static readonly Pending = 1; 
}