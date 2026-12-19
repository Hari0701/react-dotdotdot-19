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
window.getComputedStyle = () => ({ getPropertyValue: (p) => (p === 'line-height' ? '10px' : '10px') });

const React = require('react');
const Dotdotdot = require('..');
const major = Number(React.version.split('.')[0]);
const act = React.act || require('react-dom/test-utils').act;

function mount(props, text) {
  const host = document.body.appendChild(document.createElement('div'));
  const element = React.createElement(Dotdotdot, props, text);
  let unmount;
  act(() => {
    if (major >= 18) {
      const root = require('react-dom/client').createRoot(host);
      root.render(element);
      unmount = () => root.unmount();
    } else {
      const ReactDOM = require('react-dom');
      ReactDOM.render(element, host);
      unmount = () => ReactDOM.unmountComponentAtNode(host);
    }
  });
  return { node: host.firstChild, unmount: () => act(unmount) };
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

test.after(() => { window.close(); setImmediate(() => process.exit()); });
