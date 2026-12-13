'use client';
'use strict';
var React = require('react');
var clamp = require('./clamp.js');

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
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.update, false);
    window.removeEventListener('load', this.update, false);
  }

  componentDidUpdate() {
    this.dotdotdot(this.container);
  }

  dotdotdot(container) {
    if (!container || !this.props.clamp) {
      return;
    }
    var options = {};
    OPTIONS.forEach((name) => {
      if (name in this.props) options[name] = this.props[name];
    });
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
