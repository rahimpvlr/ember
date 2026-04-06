import EmberRouter from '@embroider/router';
import config from 'book-tracker/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route('books', { path: '/' });
  this.route('stats');
});
