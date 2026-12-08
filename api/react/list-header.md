# ion-list-header

URL: https://ionicframework.com/docs/api/list-header

Version: v8

[shadow](/docs/reference/glossary#shadow)

List headers are block elements that are used to describe the contents of a [list](./list.mdx). Unlike [item dividers](./item-divider.mdx), list headers should only be used once at the top of a list of [items](./item.mdx).

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel, IonList, IonListHeader } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonListHeader>
        <IonLabel>Video Games</IonLabel>
      </IonListHeader>
      <IonItem>
        <IonLabel>Pokémon Yellow</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Mega Man X</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>The Legend of Zelda</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Pac-Man</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Super Mario World</IonLabel>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

## Buttons in List Headers

A [button](./button.mdx) placed in a list header can be useful for showing part of a list and redirecting to the full list with the button.

**React**

```tsx
import React from 'react';
import { IonButton, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/react';

function Example() {
  return (
    <IonList>
      <IonListHeader>
        <IonLabel>Video Games</IonLabel>
        <IonButton>See All</IonButton>
      </IonListHeader>
      <IonItem>
        <IonLabel>Pokémon Yellow</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Mega Man X</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>The Legend of Zelda</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Pac-Man</IonLabel>
      </IonItem>
      <IonItem>
        <IonLabel>Super Mario World</IonLabel>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

## List Header Lines

List headers do not show a bottom border by default. The `lines` property can be modified to `"full"` or `"inset"` which will show a full width border or an inset border with left padding, respectively.

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel, IonList, IonListHeader } from '@ionic/react';

function Example() {
  return (
    <>
      <IonList>
        <IonListHeader>
          <IonLabel>Default</IonLabel>
        </IonListHeader>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
      </IonList>

      <IonList>
        <IonListHeader lines="inset">
          <IonLabel>Inset</IonLabel>
        </IonListHeader>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
      </IonList>

      <IonList>
        <IonListHeader lines="full">
          <IonLabel>Full</IonLabel>
        </IonListHeader>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
        <IonItem>
          <IonLabel>Item</IonLabel>
        </IonItem>
      </IonList>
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
import { IonLabel, IonListHeader } from '@ionic/react';

function Example() {
  return (
    <>
      <IonListHeader>
        <IonLabel>Default</IonLabel>
      </IonListHeader>
      <IonListHeader color="primary">
        <IonLabel>Primary</IonLabel>
      </IonListHeader>
      <IonListHeader color="secondary">
        <IonLabel>Secondary</IonLabel>
      </IonListHeader>
      <IonListHeader color="tertiary">
        <IonLabel>Tertiary</IonLabel>
      </IonListHeader>
      <IonListHeader color="success">
        <IonLabel>Success</IonLabel>
      </IonListHeader>
      <IonListHeader color="warning">
        <IonLabel>Warning</IonLabel>
      </IonListHeader>
      <IonListHeader color="danger">
        <IonLabel>Danger</IonLabel>
      </IonListHeader>
      <IonListHeader color="light">
        <IonLabel>Light</IonLabel>
      </IonListHeader>
      <IonListHeader color="medium">
        <IonLabel>Medium</IonLabel>
      </IonListHeader>
      <IonListHeader color="dark">
        <IonLabel>Dark</IonLabel>
      </IonListHeader>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-list-header {
  --background: #19422d;
  --color: #fff;

  --border-width: 0 0 4px 0;
  --border-color: #f24aec;
  --border-style: double;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonLabel, IonListHeader } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonListHeader>
      <IonLabel>Custom List Header</IonLabel>
    </IonListHeader>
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

### lines

| | |
| --- | --- |
| **Description** | How the bottom border should be displayed on the list header. |
| **Attribute** | `lines` |
| **Type** | `"full" ｜ "inset" ｜ "none" ｜ undefined` |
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

| Name | Description |
| --- | --- |
| `inner` | The inner wrapper element that arranges the list header content. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the list header |
| `--border-color` | Color of the list header border |
| `--border-style` | Style of the list header border |
| `--border-width` | Width of the list header border |
| `--color` | Color of the list header text |
| `--inner-border-width` | Width of the inner list header border |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the list header |
| `--border-color` | Color of the list header border |
| `--border-style` | Style of the list header border |
| `--border-width` | Width of the list header border |
| `--color` | Color of the list header text |
| `--inner-border-width` | Width of the inner list header border |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
