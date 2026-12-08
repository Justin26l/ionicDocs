# ion-breadcrumbs

URL: https://ionicframework.com/docs/api/breadcrumbs

Version: v8

[shadow](/docs/reference/glossary#shadow)

Breadcrumbs are navigation items that are used to indicate where a user is on an app or site. They should be used for large sites and apps with hierarchically arranged pages. Breadcrumbs can be collapsed based on the maximum number that can show, and the collapsed indicator can be clicked on to present a popover with more information or expand the collapsed breadcrumbs.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';
function Example() {
  return (
    <IonBreadcrumbs>
      <IonBreadcrumb href="#home">Home</IonBreadcrumb>
      <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
      <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
      <IonBreadcrumb href="#film">Film</IonBreadcrumb>
    </IonBreadcrumbs>
  );
}
export default Example;
```

## Using Icons

### Icons on Items

**React**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs, IonIcon, IonLabel } from '@ionic/react';
import { camera, film, flash, home } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonLabel>Icons at Start</IonLabel>
      <IonBreadcrumbs>
        <IonBreadcrumb href="#home">
          <IonIcon slot="start" icon={home}></IonIcon>
          Home
        </IonBreadcrumb>
        <IonBreadcrumb href="#electronics">
          <IonIcon slot="start" icon={flash}></IonIcon>
          Electronics
        </IonBreadcrumb>
        <IonBreadcrumb href="#cameras">
          <IonIcon slot="start" icon={camera}></IonIcon>
          Cameras
        </IonBreadcrumb>
        <IonBreadcrumb href="#film">
          <IonIcon slot="start" icon={film}></IonIcon>
          Film
        </IonBreadcrumb>
      </IonBreadcrumbs>

      <IonLabel className="ion-margin-top">Icons at End</IonLabel>
      <IonBreadcrumbs>
        <IonBreadcrumb href="#home">
          Home
          <IonIcon slot="end" icon={home}></IonIcon>
        </IonBreadcrumb>
        <IonBreadcrumb href="#electronics">
          Electronics
          <IonIcon slot="end" icon={flash}></IonIcon>
        </IonBreadcrumb>
        <IonBreadcrumb href="#cameras">
          Cameras
          <IonIcon slot="end" icon={camera}></IonIcon>
        </IonBreadcrumb>
        <IonBreadcrumb href="#film">
          Film
          <IonIcon slot="end" icon={film}></IonIcon>
        </IonBreadcrumb>
      </IonBreadcrumbs>
    </>
  );
}
export default Example;
```

### Custom Separators

**React**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs, IonIcon } from '@ionic/react';
import { arrowForwardCircle } from 'ionicons/icons';

function Example() {
  return (
    <IonBreadcrumbs>
      <IonBreadcrumb href="#home">
        Home
        <IonIcon slot="separator" icon={arrowForwardCircle}></IonIcon>
      </IonBreadcrumb>
      <IonBreadcrumb href="#electronics">
        Electronics
        <IonIcon slot="separator" icon={arrowForwardCircle}></IonIcon>
      </IonBreadcrumb>
      <IonBreadcrumb href="#cameras">
        Cameras
        <IonIcon slot="separator" icon={arrowForwardCircle}></IonIcon>
      </IonBreadcrumb>
      <IonBreadcrumb href="#film">
        Film
        <IonIcon slot="separator" icon={arrowForwardCircle}></IonIcon>
      </IonBreadcrumb>
    </IonBreadcrumbs>
  );
}
export default Example;
```

## Collapsing Items

### Max Items

If there are more items than the value of `maxItems`, the breadcrumbs will be collapsed. By default, only the first and last items will be shown.

**React**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';
function Example() {
  return (
    <IonBreadcrumbs maxItems={4}>
      <IonBreadcrumb href="#home">Home</IonBreadcrumb>
      <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
      <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
      <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
      <IonBreadcrumb href="#film">Film</IonBreadcrumb>
      <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
    </IonBreadcrumbs>
  );
}
export default Example;
```

### Items Before or After Collapse

Once the items are collapsed, the number of items to show can be controlled by the `itemsBeforeCollapse` and `itemsAfterCollapse` properties.

**React**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';
function Example() {
  return (
    <>
      <div>Before Collapse = 2</div>
      <IonBreadcrumbs maxItems={4} itemsBeforeCollapse={2}>
        <IonBreadcrumb href="#home">Home</IonBreadcrumb>
        <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
        <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
        <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
        <IonBreadcrumb href="#film">Film</IonBreadcrumb>
        <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
      </IonBreadcrumbs>

      <div className="ion-margin-top">Before Collapse = 0</div>
      <IonBreadcrumbs maxItems={4} itemsBeforeCollapse={0}>
        <IonBreadcrumb href="#home">Home</IonBreadcrumb>
        <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
        <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
        <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
        <IonBreadcrumb href="#film">Film</IonBreadcrumb>
        <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
      </IonBreadcrumbs>

      <div className="ion-margin-top">After Collapse = 2</div>
      <IonBreadcrumbs maxItems={4} itemsAfterCollapse={2}>
        <IonBreadcrumb href="#home">Home</IonBreadcrumb>
        <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
        <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
        <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
        <IonBreadcrumb href="#film">Film</IonBreadcrumb>
        <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
      </IonBreadcrumbs>

      <div className="ion-margin-top">Before Collapse = 2, After Collapse = 2</div>
      <IonBreadcrumbs maxItems={4} itemsBeforeCollapse={2} itemsAfterCollapse={2}>
        <IonBreadcrumb href="#home">Home</IonBreadcrumb>
        <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
        <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
        <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
        <IonBreadcrumb href="#film">Film</IonBreadcrumb>
        <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
      </IonBreadcrumbs>
    </>
  );
}
export default Example;
```

### Collapsed Indicator Click -- Expand Breadcrumbs

Clicking the collapsed indicator will fire the `ionCollapsedClick` event. This can be used to, for example, expand the breadcrumbs.

**React**

```tsx
import React, { useState } from 'react';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';

function Example() {
  const [maxBreadcrumbs, setMaxBreadcrumbs] = useState<number | undefined>(4);

  return (
    <IonBreadcrumbs maxItems={maxBreadcrumbs} onIonCollapsedClick={() => setMaxBreadcrumbs(undefined)}>
      <IonBreadcrumb href="#home">Home</IonBreadcrumb>
      <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
      <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
      <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
      <IonBreadcrumb href="#film">Film</IonBreadcrumb>
      <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
    </IonBreadcrumbs>
  );
}
export default Example;
```

### Collapsed Indicator Click -- Present Popover

The `ionCollapsedClick` event can also be used to present an overlay (in this case, an `ion-popover`) showing the hidden breadcrumbs.

**React**

```tsx
import React, { useRef, useState } from 'react';
import { IonBreadcrumb, IonBreadcrumbs, IonContent, IonItem, IonLabel, IonList, IonPopover } from '@ionic/react';

function Example() {
  const popover = useRef<HTMLIonPopoverElement>(null);
  const [collapsedBreadcrumbs, setCollapsedBreadcrumbs] = useState<HTMLIonBreadcrumbElement[]>([]);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const openPopover = (e: Event) => {
    setCollapsedBreadcrumbs((e as CustomEvent).detail.collapsedBreadcrumbs);
    popover.current!.event = e;
    setPopoverOpen(true);
  };

  return (
    <>
      <IonBreadcrumbs maxItems={4} onIonCollapsedClick={openPopover}>
        <IonBreadcrumb href="#home">Home</IonBreadcrumb>
        <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
        <IonBreadcrumb href="#photography">Photography</IonBreadcrumb>
        <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
        <IonBreadcrumb href="#film">Film</IonBreadcrumb>
        <IonBreadcrumb href="#35mm">35 mm</IonBreadcrumb>
      </IonBreadcrumbs>
      <IonPopover ref={popover} isOpen={popoverOpen} onDidDismiss={() => setPopoverOpen(false)}>
        <IonContent>
          <IonList>
            {collapsedBreadcrumbs.map((breadcrumb, i) => (
              <IonItem href={breadcrumb.href} lines={i === collapsedBreadcrumbs.length - 1 ? 'none' : undefined}>
                <IonLabel>{breadcrumb.textContent}</IonLabel>
              </IonItem>
            ))}
          </IonList>
        </IonContent>
      </IonPopover>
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
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';
function Example() {
  return (
    <IonBreadcrumbs color="primary">
      <IonBreadcrumb href="#home">Home</IonBreadcrumb>
      <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
      <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
      <IonBreadcrumb href="#film">Film</IonBreadcrumb>
    </IonBreadcrumbs>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-breadcrumb {
  --color: rgb(81, 155, 198);
  --color-active: rgb(150, 112, 220);
  --color-hover: rgb(103, 61, 180);
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonBreadcrumbs>
      <IonBreadcrumb href="#home">Home</IonBreadcrumb>
      <IonBreadcrumb href="#electronics">Electronics</IonBreadcrumb>
      <IonBreadcrumb href="#cameras">Cameras</IonBreadcrumb>
      <IonBreadcrumb href="#film">Film</IonBreadcrumb>
    </IonBreadcrumbs>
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

### itemsAfterCollapse

| | |
| --- | --- |
| **Description** | The number of breadcrumbs to show after the collapsed indicator. If `itemsBeforeCollapse` + `itemsAfterCollapse` is greater than `maxItems`, the breadcrumbs will not be collapsed. |
| **Attribute** | `items-after-collapse` |
| **Type** | `number` |
| **Default** | `1` |

### itemsBeforeCollapse

| | |
| --- | --- |
| **Description** | The number of breadcrumbs to show before the collapsed indicator. If `itemsBeforeCollapse` + `itemsAfterCollapse` is greater than `maxItems`, the breadcrumbs will not be collapsed. |
| **Attribute** | `items-before-collapse` |
| **Type** | `number` |
| **Default** | `1` |

### maxItems

| | |
| --- | --- |
| **Description** | The maximum number of breadcrumbs to show before collapsing. |
| **Attribute** | `max-items` |
| **Type** | `number ｜ undefined` |
| **Default** | `undefined` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionCollapsedClick`  | Emitted when the collapsed indicator is clicked on. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
