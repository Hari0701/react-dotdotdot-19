'use client';
'use strict';
var React = require('react');
var clamp = require('./clamp.js');
var snapshot = require('./snapshot.js');

var OPTIONS = ['animate', 'clamp', 'splitOnChars', 'truncationChar', 'truncationHTML', 'useNativeClamp'];

/**
 * Multiline text-overflow: ellipsis
 */
class Dotdotdot extends React.Component {
  constructor(props) {
    super(props);
    this.update = this.update.bind(this);
    this.getContainerRef = (container) => {
      this.container = container;
    };
  }

  componentDidMount() {
    window.addEventListener('resize', this.update, false);
    // not all fonts may be loaded yet on window.load
    window.addEventListener('load', this.update, false);
    this.dotdotdot(this.container);
    this.observeWidth();
  }

  getSnapshotBeforeUpdate() {
    this.restore();
    return null;
  }

  componentWillUnmount() {
    this.cancel();
    if (this.observer) this.observer.disconnect();
    window.removeEventListener('resize', this.update, false);
    window.removeEventListener('load', this.update, false);
  }

  componentDidUpdate() {
    this.dotdotdot(this.container);
    this.observeWidth();
  }

  // the space can change without the window changing, for example when a sidebar closes
  observeWidth() {
    if (typeof ResizeObserver === 'undefined' || this.observed === this.container) return;
    if (this.observer) this.observer.disconnect();
    this.observed = this.container;
    var width = this.container.clientWidth;
    this.observer = new ResizeObserver(() => {
      if (this.container.clientWidth === width) return;
      width = this.container.clientWidth;
      this.update();
    });
    this.observer.observe(this.container);
  }

  cancel() {
    if (this.run) this.run.cancelled = true;
  }

  restore() {
    this.cancel();
    if (this.restoreContent) this.restoreContent();
    this.restoreContent = null;
  }

  dotdotdot(container) {
    if (!container || !this.props.clamp) {
      return;
    }
    var options = {};
    OPTIONS.forEach((name) => {
      if (name in this.props) options[name] = this.props[name];
    });
    var run = (this.run = { cancelled: false });
    options.isCancelled = () => run.cancelled;
    this.restoreContent = snapshot(container);
    clamp(container, options);
  }

  update() {
    this.forceUpdate();
  }

  render() {
    return React.createElement(
      this.props.tagName,
      { ref: this.getContainerRef, className: this.props.className },
      this.props.children
    );
  }
}

Dotdotdot.defaultProps = {
  truncationChar: '\u2026',
  useNativeClamp: false,
  tagName: 'div'
};

module.exports = Dotdotdot;
module.exports.default = Dotdotdot;
