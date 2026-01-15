import { Component, ComponentRef, inject, OnDestroy, OnInit, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MicroFrontendLoaderService } from './services/micro-frontend-loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy{
  protected readonly title = signal('in-cinemas');

  @ViewChild('moviesList',{ read: ViewContainerRef, static: true }) moviesListContainerRef!: ViewContainerRef; // to load dynamic components
  @ViewChild('cinemaListing',{ read: ViewContainerRef, static: true }) cinemaListingContainerRef!: ViewContainerRef; // to load dynamic components

  private moviesListRemoteComponentRef : ComponentRef<any> | null = null;
  private cinemaListingRemoteComponentRef : ComponentRef<any> | null = null;

  microFrontendLoaderService = inject(MicroFrontendLoaderService);

  async ngOnInit(): Promise<void> {
    try {
        const moviesListModule = await this.microFrontendLoaderService.loadRemoteComponent(4201,'movies-list');
        const cinemaListingModule = await this.microFrontendLoaderService.loadRemoteComponent(4202,'cinema-listing');


        this.moviesListContainerRef.clear();
        this.moviesListRemoteComponentRef = this.moviesListContainerRef.createComponent(moviesListModule.App);
        this.moviesListRemoteComponentRef.changeDetectorRef.detectChanges();

        this.cinemaListingContainerRef.clear();
        this.cinemaListingRemoteComponentRef = this.cinemaListingContainerRef.createComponent(cinemaListingModule.App);
        this.cinemaListingRemoteComponentRef.changeDetectorRef.detectChanges();

    } catch (error) {
      console.error('Error loading movies list remote component:', error);
    }
  }
  ngOnDestroy(): void {
    if (this.moviesListRemoteComponentRef) {
      this.moviesListRemoteComponentRef.destroy();
    }
  }

}
