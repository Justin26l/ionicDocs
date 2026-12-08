# ion-segment

URL: https://ionicframework.com/docs/api/segment

Version: v9

[shadow](/docs/reference/glossary#shadow)

Segments display a group of related buttons, sometimes known as segmented controls, in a horizontal row. They can be displayed inside of a toolbar or the main content.

Their functionality is similar to tabs, where selecting one will deselect all others. Segments are useful for toggling between different views inside of the content. Tabs should be used instead of a segment when clicking on a control should navigate between pages.

## Basic Usage

Segments consist of [segment buttons](./segment-button.mdx) with a `value` property on each button. Set the `value` property on the segment to match the value of a button to select that button. Segments can also be disabled to prevent users from interacting with them.

**React**

```tsx
import React from 'react';
import { IonLabel, IonSegment, IonSegmentButton } from '@ionic/react';

function Example() {
  return (
    <>
      <IonSegment value="default">
        <IonSegmentButton value="default">
          <IonLabel>Default</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>

      <IonSegment disabled={true} value="disabled">
        <IonSegmentButton value="disabled">
          <IonLabel>Disabled</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
    </>
  );
}
export default Example;
```

## Scrollable Segments

Segments are not scrollable by default. Each segment button has a fixed width, and the width is determined by dividing the number of segment buttons by the screen width. This ensures that each segment button can be displayed on the screen without having to scroll. As a result, some segment buttons with longer labels may get cut off. To avoid this we recommend either using a shorter label or switching to a scrollable segment by setting the `scrollable` property to `true`. This will cause the segment to scroll horizontally, but will allow each segment button to have a variable width.

**React**

```tsx
import React from 'react';
import { IonIcon, IonSegment, IonSegmentButton } from '@ionic/react';
import { home, heart, pin, star, call, globe, basket, barbell, trash, person } from 'ionicons/icons';

function Example() {
  return (
    <IonSegment scrollable={true} value="heart">
      <IonSegmentButton value="home">
        <IonIcon icon={home}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="heart">
        <IonIcon icon={heart}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="pin">
        <IonIcon icon={pin}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="star">
        <IonIcon icon={star}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="call">
        <IonIcon icon={call}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="globe">
        <IonIcon icon={globe}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="basket">
        <IonIcon icon={basket}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="barbell">
        <IonIcon icon={barbell}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="trash">
        <IonIcon icon={trash}></IonIcon>
      </IonSegmentButton>
      <IonSegmentButton value="person">
        <IonIcon icon={person}></IonIcon>
      </IonSegmentButton>
    </IonSegment>
  );
}
export default Example;
```

## Segments in Toolbars

{/* Reuse the playground from the Toolbar directory */}

**React**

```tsx
import React from 'react';
import { IonHeader, IonLabel, IonSegment, IonSegmentButton, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <IonHeader>
      <IonToolbar>
        <IonSegment value="all">
          <IonSegmentButton value="all">
            <IonLabel>All</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="favorites">
            <IonLabel>Favorites</IonLabel>
          </IonSegmentButton>
        </IonSegment>
      </IonToolbar>
    </IonHeader>
  );
}
export default Example;
```

## Swipeable Segments

Each [segment button](./segment-button.mdx) can be associated with a [segment content](./segment-content.mdx) element that will be displayed when the segment is active. With this approach, each segment's content can be swiped or scrolled between and the segment will be updated to reflect the currently visible content.

:::warning

If no initial `value` is assigned to the `ion-segment` when using swipeable segments, the segment will default to the value of the first segment button.

Segment buttons cannot be disabled when used with swipeable segments.

:::

**React · `src/main.css`**

```css
ion-segment-view {
  height: 150px;
}

ion-segment-content {
  display: flex;
  align-items: center;
  justify-content: center;
}
ion-segment-content:nth-of-type(1) {
  background: lightpink;
}
ion-segment-content:nth-of-type(2) {
  background: lightblue;
}
ion-segment-content:nth-of-type(3) {
  background: lightgreen;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonLabel, IonSegment, IonSegmentButton, IonSegmentContent, IonSegmentView } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonSegment value="first">
        <IonSegmentButton value="first" contentId="first">
          <IonLabel>First</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="second" contentId="second">
          <IonLabel>Second</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="third" contentId="third">
          <IonLabel>Third</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegmentView>
        <IonSegmentContent id="first">First</IonSegmentContent>
        <IonSegmentContent id="second">Second</IonSegmentContent>
        <IonSegmentContent id="third">Third</IonSegmentContent>
      </IonSegmentView>
    </>
  );
}
export default Example;
```

## Theming

### Colors

**React**

```tsx
import React from 'react';
import { IonLabel, IonSegment, IonSegmentButton } from '@ionic/react';

function Example() {
  return (
    <>
      <IonSegment value="default">
        <IonSegmentButton value="default">
          <IonLabel>Default</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="primary" value="primary">
        <IonSegmentButton value="primary">
          <IonLabel>Primary</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="secondary" value="secondary">
        <IonSegmentButton value="secondary">
          <IonLabel>Secondary</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="tertiary" value="tertiary">
        <IonSegmentButton value="tertiary">
          <IonLabel>Tertiary</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="success" value="success">
        <IonSegmentButton value="success">
          <IonLabel>Success</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="warning" value="warning">
        <IonSegmentButton value="warning">
          <IonLabel>Warning</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="danger" value="danger">
        <IonSegmentButton value="danger">
          <IonLabel>Danger</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="light" value="light">
        <IonSegmentButton value="light">
          <IonLabel>Light</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="medium" value="medium">
        <IonSegmentButton value="medium">
          <IonLabel>Medium</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
      <IonSegment color="dark" value="dark">
        <IonSegmentButton value="dark">
          <IonLabel>Dark</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-segment {
  --background: #54dc98;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonLabel, IonSegment, IonSegmentButton } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonSegment value="custom">
        <IonSegmentButton value="custom">
          <IonLabel>Custom</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="segment">
          <IonLabel>Segment</IonLabel>
        </IonSegmentButton>
      </IonSegment>
    </>
  );
}
export default Example;
```

## Accessibility

### Keyboard Interactions

The component has full keyboard support for navigating between and selecting `ion-segment-button` elements. By default, keyboard navigation will only focus `ion-segment-button` elements, but you can use the `selectOnFocus` property to ensure that they get selected on focus as well. The following table details what each key does:

| Key                                  | Description                                    |
| ------------------------------------ | ---------------------------------------------- |
| <kbd>ArrowRight</kbd>                | Focuses the next focusable element.            |
| <kbd>ArrowLeft</kbd>                 | Focuses the previous focusable element.        |
| <kbd>Home</kbd>                      | Focuses the first focusable element.           |
| <kbd>End</kbd>                       | Focuses the last focusable element.            |
| <kbd>Space</kbd> or <kbd>Enter</kbd> | Selects the element that is currently focused. |

## Interfaces

### SegmentChangeEventDetail

```typescript
interface SegmentChangeEventDetail {
  value?: string;
}
```

### SegmentCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface SegmentCustomEvent extends CustomEvent {
  target: HTMLIonSegmentElement;
  detail: SegmentChangeEventDetail;
}
```

## Properties

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the segment. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### scrollable

| | |
| --- | --- |
| **Description** | If `true`, the segment buttons will overflow and the user can swipe to see them. In addition, this will disable the gesture to drag the indicator between the buttons in order to swipe to see hidden buttons. |
| **Attribute** | `scrollable` |
| **Type** | `boolean` |
| **Default** | `false` |

### selectOnFocus

| | |
| --- | --- |
| **Description** | If `true`, navigating to an `ion-segment-button` with the keyboard will focus and select the element. If `false`, keyboard navigation will only focus the `ion-segment-button` element. |
| **Attribute** | `select-on-focus` |
| **Type** | `boolean` |
| **Default** | `false` |

### swipeGesture

| | |
| --- | --- |
| **Description** | If `true`, users will be able to swipe between segment buttons to activate them. |
| **Attribute** | `swipe-gesture` |
| **Type** | `boolean` |
| **Default** | `true` |

### value

| | |
| --- | --- |
| **Description** | the value of the segment. |
| **Attribute** | `value` |
| **Type** | `number ｜ string ｜ undefined` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionChange`  | Emitted when the value property has changed and any dragging pointer has been released from `ion-segment`.<br /><br />This event will not emit when programmatically setting the `value` property. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the segment button |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the segment button |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
