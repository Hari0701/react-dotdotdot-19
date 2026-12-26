# Changelog

## react-dotdotdot-19 1.0.0

- Uses the container ref instead of `findDOMNode`, so it works on React 19.
- Text is escaped before being written back when `truncationHTML` is used.
- Text comes back when the box gets wider or `clamp` changes. The box is watched with `ResizeObserver`.
- Nested markup is cut correctly.
- Top and bottom padding no longer break the line count.
- A `truncationChar` that also appears in the text no longer eats it.
- An `animate` run stops when the content changes or the component is removed.
- Includes the unreleased upstream fix for `getComputedStyle(...)` returning null.
- Removed the `object.pick` and `prop-types` dependencies.

## react-dotdotdot (original)

1.3.1
- Update TypeScript definition to add missing props (thanks @tuxracer)
- round line-height value from computed float value - IE11 fix (thanks @YoonjiJang)

1.3.0
- `useNativeClamp` prop is set to false by default, it was causing some issues.
- Comments are not counted as a text anymore
- Remove Github's `potential security vulnerability ` with `react-dom`

1.2.4
- Added TypeScript typings (thanks @vojty and @feimosi)

1.2.3
- Add the option to choose a tag other than `div` (thanks @Kalita-Roman)
- Fix demo on Firefox
- Added `.npmignore` to limit package size

1.2.2
- Revert: Fix break word for long text
- Update documentation

1.2.1
- Update documentation
- Re-trigger clamp on window.load
- Allow for all params to passed to clamp-js (splitOnChars, animate, etc)

1.2.0
- Fix word breaking for long text (issues #21 and #15; Thanks @krzysztofczernek).
- calculate correct height for many childs + clamp: 'auto' (thanks @rurquia)
- Update dependencies to support react 16 (thanks @emersonbroga)

1.0.17
- Support for IE11, Edge and Firefox (thanks, @kkwiatkowski)

1.0.16
- Remove clamp-js from package.json dependencies, as it's not maintained anymore.
- Bugfix for `TypeError: elem.lastChild is null` in Firefox.
