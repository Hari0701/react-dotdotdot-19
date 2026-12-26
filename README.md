# react-dotdotdot-19

A drop-in replacement for [react-dotdotdot](https://github.com/CezaryDanielNowak/React-dotdotdot) that works with React 19. Multiline text ellipsis (line clamp).

react-dotdotdot 1.3.1 calls `ReactDOM.findDOMNode`, which React 19 removed.

```sh
npm uninstall react-dotdotdot
npm install react-dotdotdot-19
```

```diff
- import Dotdotdot from 'react-dotdotdot';
+ import Dotdotdot from 'react-dotdotdot-19';
```

**Do you need it?** CSS `line-clamp` covers plain multiline truncation. Use this package if you already use react-dotdotdot, or need `truncationHTML`, `splitOnChars` or a height to clamp to.

## What changed

- Works on React 16.8 to 19, with no dependencies and no `prop-types`.
- Fixes from the original's open issues: text comes back when there is more room or `clamp` changes; nested markup is cut; padding is allowed for; a space as `truncationChar` no longer removes spaces.
- With `truncationHTML`, your text is escaped, so it can no longer turn into HTML. `truncationHTML` itself is inserted as HTML: never build it from user input.
- Code that relied on `propTypes` will not find them.

The clamping logic is the original one, based on Clamp.js. MIT licensed, originally by Cezary Daniel Nowak.

Sample usage
----------------
```
import React from 'react'
import Dotdotdot from 'react-dotdotdot-19'

...

render() {
	return (
		<div>
			<Dotdotdot clamp={3}>
				<p>
					Long, long <br />
					content,<br />
					3 lines <br />
					will be shown.
				</p>
			</Dotdotdot>
		</div>
	)
}

```


Dotdotdot props:
----------------
**clamp** (Number | String | 'auto'). This controls where and when to clamp the text of an element. Submitting a number controls the number of lines that should be displayed. Second, you can submit a CSS value (in px or em) that controls the height of the element as a String. Finally, you can submit the word 'auto' as a string. Auto will try to fill up the available space with the content and then automatically clamp once content no longer fits. This last option should only be set if a static height is being set on the element elsewhere (such as through CSS) otherwise no clamping will be done.

**useNativeClamp**: [default: `false`] Use -webkit-line-clamp available in Webkit (Chrome, Safari) only.

**splitOnChars**: [default: `['.', '-', '–', '—', ' ']`] Split on sentences (periods), hypens, en-dashes, em-dashes, and words (spaces).

**animate**: [default: false] animated clamp

**truncationChar**: The character to insert at the end of the HTML element after truncation is performed. This defaults to an ellipsis (…).
  `useNativeClamp` overrides it to default.

**truncationHTML**: String of HTML to use instead of truncationChar

**tagName**: [default: `div`] (String). The type of HTML tag which will wrap the component's content.

Known limits
------------
- One unbroken word wider than the box does not wrap by itself. Add `overflow-wrap: anywhere` or `word-break: break-all`.
- Content that changes by itself (a child with its own state) is not re-clamped until the component re-renders.
