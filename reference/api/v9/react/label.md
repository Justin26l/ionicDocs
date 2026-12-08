# ion-label

URL: https://ionicframework.com/docs/api/label

Version: v9

[scoped](/docs/reference/glossary#scoped)

Label is an element used primarily to add text content to [Item](./item.mdx) components. Label can also be used inside of form control components such as [Input](./input.mdx) or [Radio](./radio.mdx) when specifying the visible label, but it is not required.

The position of the label inside of an item can be inline, fixed, stacked, or floating.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonLabel>Label</IonLabel>
    </>
  );
}
export default Example;
```

## Item Labels

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonLabel>Default Label</IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          Multi-line text that should ellipsis when it is too long to fit on one line. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel className="ion-text-wrap">
          Multi-line text that should wrap when it is too long to fit on one line. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          <h1>Heading</h1>
          <p>Paragraph</p>
        </IonLabel>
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
import { IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonLabel>Default</IonLabel>
      <IonLabel color="primary">Primary</IonLabel>
      <IonLabel color="secondary">Secondary</IonLabel>
      <IonLabel color="tertiary">Tertiary</IonLabel>
      <IonLabel color="success">Success</IonLabel>
      <IonLabel color="warning">Warning</IonLabel>
      <IonLabel color="danger">Danger</IonLabel>
      <IonLabel color="light">Light</IonLabel>
      <IonLabel color="medium">Medium</IonLabel>
      <IonLabel color="dark">Dark</IonLabel>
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

### position

| | |
| --- | --- |
| **Description** | The position determines where and how the label behaves inside an item. |
| **Attribute** | `position` |
| **Type** | `"fixed" ｜ "floating" ｜ "stacked" ｜ undefined` |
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
| `--color` | Color of the label. This property is only available when using `ion-label` inside of an `ion-item`. |

**MD**

| Name | Description |
| --- | --- |
| `--color` | Color of the label. This property is only available when using `ion-label` inside of an `ion-item`. |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
