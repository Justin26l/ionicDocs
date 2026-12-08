# ion-note

URL: https://ionicframework.com/docs/api/note

Version: v9

[shadow](/docs/reference/glossary#shadow)

Notes are text elements generally used as subtitles that provide more information. They are styled to appear grey by default. Notes can be used in an item as metadata text.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonNote } from '@ionic/react';

function Example() {
  return (
    <>
      <IonNote>Default Note</IonNote>
    </>
  );
}
export default Example;
```

## Item Notes

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel, IonNote } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonLabel>Label</IonLabel>
        <IonNote slot="end">Note (End)</IonNote>
      </IonItem>

      <IonItem>
        <IonNote slot="start">Note (Start)</IonNote>
        <IonLabel>Label</IonLabel>
      </IonItem>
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
import { IonNote } from '@ionic/react';

function Example() {
  return (
    <>
      <IonNote>Default Note</IonNote>
      <IonNote color="primary">Primary Note</IonNote>
      <IonNote color="secondary">Secondary Note</IonNote>
      <IonNote color="tertiary">Tertiary Note</IonNote>
      <IonNote color="success">Success Note</IonNote>
      <IonNote color="warning">Warning Note</IonNote>
      <IonNote color="danger">Danger Note</IonNote>
      <IonNote color="light">Light Note</IonNote>
      <IonNote color="medium">Medium Note</IonNote>
      <IonNote color="dark">Dark Note</IonNote>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-note {
  --color: #54dc98;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonNote } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonNote>Default Note</IonNote>
    </>
  );
}
export default Example;
```

## Properties

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--color` | Color of the note |

**MD**

| Name | Description |
| --- | --- |
| `--color` | Color of the note |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
