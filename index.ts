// index.ts
// Entry point — registers the root component with Expo's runtime.
// Without registerRootComponent, the error "main has not been registered" is thrown.

import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
