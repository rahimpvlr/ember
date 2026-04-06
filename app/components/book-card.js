import Component from '@glimmer/component';
import { action } from '@ember/object';

export default class BookCardComponent extends Component {
  @action
  onToggleClick() {
    if (this.args.onToggle) {
      this.args.onToggle(this.args.book);
    }
  }
}
