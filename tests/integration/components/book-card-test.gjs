import { module, test } from 'qunit';
import { setupRenderingTest } from 'book-tracker/tests/helpers';
import { render } from '@ember/test-helpers';
import BookCard from 'book-tracker/components/book-card';

module('Integration | Component | book-card', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Updating values is achieved using autotracking, just like in app code. For example:
    // class State { @tracked myProperty = 0; }; const state = new State();
    // and update using state.myProperty = 1; await rerender();
    // Handle any actions with function myAction(val) { ... };

    await render(<template><BookCard /></template>);

    assert.dom().hasText('');

    // Template block usage:
    await render(<template>
      <BookCard>
        template block text
      </BookCard>
    </template>);

    assert.dom().hasText('template block text');
  });
});
