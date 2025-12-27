import { initializeApp } from "firebase/app";
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSyANGa6iFesulF-tbJyuY-GhwtbvuKPOx7o",
    authDomain: "eventos-d9ec1.firebaseapp.com",
    projectId: "eventos-d9ec1",
    storageBucket: "eventos-d9ec1.firebasestorage.app",
    messagingSenderId: "819877882468",
    appId: "1:819877882468:web:eb53f19b686fa128898d71",
    measurementId: "G-GZMF2GZRS0"
  },
  enablePush: true,
  enableCalendarExport: true
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
