# ion-chip

URL: https://ionicframework.com/docs/api/chip

Version: v8

[shadow](/docs/reference/glossary#shadow)

Chips represent complex entities in small blocks, such as a contact. A chip can contain several different elements such as avatars, text, and icons.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonChip } from '@ionic/react';
function Example() {
  return (
    <>
      <IonChip>Default</IonChip>
      <IonChip disabled={true}>Disabled</IonChip>
      <IonChip outline={true}>Outline</IonChip>
    </>
  );
}
export default Example;
```

## Slotting Components and Icons

**React**

```tsx
import React from 'react';
import { IonChip, IonAvatar, IonLabel, IonIcon } from '@ionic/react';
import { close, closeCircle, pin } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonChip>
        <IonAvatar>
          <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </IonAvatar>
        <IonLabel>Avatar Chip</IonLabel>
        <IonIcon icon={closeCircle}></IonIcon>
      </IonChip>

      <IonChip>
        <IonIcon icon={pin} color="primary"></IonIcon>
        <IonLabel>Icon Chip</IonLabel>
        <IonIcon icon={close}></IonIcon>
      </IonChip>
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
import { IonChip } from '@ionic/react';
function Example() {
  return (
    <>
      <IonChip>Default</IonChip>
      <IonChip color="primary">Primary</IonChip>
      <IonChip color="secondary">Secondary</IonChip>
      <IonChip color="tertiary">Tertiary</IonChip>
      <IonChip color="success">Success</IonChip>
      <IonChip color="warning">Warning</IonChip>
      <IonChip color="danger">Danger</IonChip>
      <IonChip color="light">Light</IonChip>
      <IonChip color="medium">Medium</IonChip>
      <IonChip color="dark">Dark</IonChip>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-chip {
  --background: #00213f;
  --color: #adefd1;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonChip } from '@ionic/react';

import './main.css';

function Example() {
  return <IonChip>Default</IonChip>;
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

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the chip. |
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

### outline

| | |
| --- | --- |
| **Description** | Display an outline style button. |
| **Attribute** | `outline` |
| **Type** | `boolean` |
| **Default** | `false` |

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
| `--background` | Background of the chip |
| `--color` | Color of the chip |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the chip |
| `--color` | Color of the chip |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
