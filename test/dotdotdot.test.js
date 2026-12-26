const test = require('node:test');
const assert = require('node:assert');
const { JSDOM } = require('jsdom');

const { window } = new JSDOM('<!doctype html><body></body>', { pretendToBeVisual: true });
Object.assign(global, { window, document: window.document, Node: window.Node });
if (!global.navigator) global.navigator = window.navigator;
global.IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has no layout: 20 characters a line, 10px a line
Object.defineProperty(window.HTMLElement.prototype, 'clientHeight', {
  get() { return Math.ceil(this.textContent.length / 20) * 10; },
});
window.getComputedStyle = () => ({ getPropertyValue: (p) => (p.startsWith('padding') ? '0px' : '10px') });

const React = require('react');
const Dotdotdot = require('..');
const major = Number(React.version.split('.')[0]);
const act = React.act || require('react-dom/test-utils').act;

function mount(props, text) {
  const host = document.body.appendChild(document.createElement('div'));
  const element = React.createElement(Dotdotdot, props, text);
  let unmount;
  let root;
  act(() => {
    if (major >= 18) {
      root = require('react-dom/client').createRoot(host);
      root.render(element);
      unmount = () => root.unmount();
    } else {
      const ReactDOM = require('react-dom');
      ReactDOM.render(element, host);
      unmount = () => ReactDOM.unmountComponentAtNode(host);
    }
  });
  const update = (next, content) => act(() => {
    const element = React.createElement(Dotdotdot, next, content);
    if (major >= 18) root.render(element);
    else require('react-dom').render(element, host);
  });
  return { node: host.firstChild, update, unmount: () => act(unmount) };
}

const long = 'word '.repeat(40);

test('clamps long text to the number of lines', () => {
  const view = mount({ clamp: 2 }, long);
  assert.ok(view.node.textContent.endsWith('\u2026'));
  assert.ok(view.node.textContent.length <= 40);
  view.unmount();
});

test('leaves short text alone, with tagName and className', () => {
  const view = mount({ clamp: 3, tagName: 'p', className: 'x' }, 'short');
  assert.strictEqual(view.node.outerHTML, '<p class="x">short</p>');
  view.unmount();
});

test('keeps markup-like text as text when truncationHTML is used', () => {
  const view = mount({ clamp: 2, truncationHTML: '<b>more</b>' }, '<img src=x> ' + long);
  assert.strictEqual(view.node.querySelector('img'), null);
  assert.ok(view.node.querySelector('b'));
  view.unmount();
});

test('shows more text again when the limit grows or the text changes', () => {
  const view = mount({ clamp: 2 }, long);
  const short = view.node.textContent.length;
  view.update({ clamp: 4 }, long);
  assert.ok(view.node.textContent.length > short);
  view.update({ clamp: 20 }, long);
  assert.strictEqual(view.node.textContent, long);
  view.update({ clamp: 2 }, 'new text');
  assert.strictEqual(view.node.textContent, 'new text');
  view.unmount();
});

test('restores elements that clamping removed or rewrote', () => {
  const content = [React.createElement('p', { key: 'a' }, long), React.createElement('p', { key: 'b' }, long)];
  for (const extra of [{}, { truncationHTML: '<i>more</i>' }]) {
    const view = mount({ clamp: 2, ...extra }, content);
    view.update({ clamp: 100, ...extra }, content);
    assert.strictEqual(view.node.innerHTML, `<p>${long}</p><p>${long}</p>`);
    view.update({ clamp: 100, ...extra }, [content[0]]);
    assert.strictEqual(view.node.innerHTML, `<p>${long}</p>`);
    view.unmount();
  }
});

test('keeps spaces when truncationChar is a space', () => {
  const view = mount({ clamp: 2, truncationChar: ' ' }, long);
  assert.ok(view.node.textContent.startsWith('word word word'));
  view.unmount();
});

test('clamps through nested elements', () => {
  const view = mount({ clamp: 2 }, [
    React.createElement('b', { key: 'a' }, 'Bold '),
    React.createElement('span', { key: 'b' }, React.createElement('i', null, long), ' end'),
    ' tail',
  ]);
  assert.ok(view.node.textContent.length <= 40, view.node.textContent);
  assert.ok(view.node.textContent.startsWith('Bold word'));
  view.unmount();
});

test.after(() => { window.close(); setImmediate(() => process.exit()); });
