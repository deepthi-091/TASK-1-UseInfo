// index.js
// True entry point of the app.
// registerRootComponent tells Expo's runtime which component is the root,
// equivalent to AppRegistry.registerComponent('main', () => App).
// Without this call you get: Invariant Violation: "main" has not been registered.

import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
