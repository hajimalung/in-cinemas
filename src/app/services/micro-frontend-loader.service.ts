import { loadRemoteModule } from "@angular-architects/native-federation";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class MicroFrontendLoaderService {
  // Service logic to load micro frontends dynamically

  async loadRemoteComponent(port:number, remoteName:string){
    try {
      return await loadRemoteModule({
        exposedModule: './Component',
        remoteEntry: `http://localhost:${port}/remoteEntry.json`,
        remoteName: remoteName,
        fallback:'Loading...'
      });
    } catch (error) {
      console.error('Error loading remote component:', error);
    }
  }
}
