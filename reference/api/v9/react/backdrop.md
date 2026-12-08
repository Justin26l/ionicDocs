# ion-backdrop

URL: https://ionicframework.com/docs/api/backdrop

Version: v9

[shadow](/docs/reference/glossary#shadow)

Backdrops are full screen components that overlay other components. They are useful behind components that transition in on top of other content and can be used to dismiss that component.

## Basic Usage

The backdrop prevents clicking or tapping on the content behind it. It is transparent by default, so the below demo includes CSS to make it visible.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import {
  IonBackdrop,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonCheckbox,
  IonButton,
} from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonBackdrop visible={true}></IonBackdrop>
      <div className="ion-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Backdrop</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonItem>
            <IonCheckbox>Checkbox</IonCheckbox>
          </IonItem>
          <IonButton expand="block">Button</IonButton>
        </IonContent>
      </div>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-backdrop {
  background: var(--ion-color-dark);
  opacity: 0.3;
}
```

## Styling

The backdrop can be customized by assigning CSS properties directly to the backdrop element. Common properties include `background-color`, `background` and `opacity`.

Content can be displayed above the backdrop by setting a `z-index` on the content, higher than the backdrop (defaults to `2`).

**React · `src/main.css`**

```css
ion-backdrop {
  opacity: 0.9;
  background: var(--ion-color-primary);
}

#box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translateY(-50%) translateX(-50%);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ion-background-color, #fff);
  width: 90%;
  height: 100px;
  border-radius: 10px;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonBackdrop, IonHeader, IonToolbar, IonTitle, IonContent, IonCheckbox, IonButton } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonBackdrop visible={true}></IonBackdrop>
      <div className="ion-page">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Backdrop</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse, cum aspernatur cupiditate nesciunt totam
            perspiciatis delectus soluta laboriosam, ullam impedit porro eaque laborum optio natus sed nostrum,
            provident expedita vero!
          </p>
        </IonContent>
      </div>
      <div id="box">
        <IonCheckbox color="light"></IonCheckbox>
        <IonButton className="ion-margin-start" color="light">
          Clickable
        </IonButton>
      </div>
    </>
  );
}
export default Example;
```

## Properties

### stopPropagation

| | |
| --- | --- |
| **Description** | If `true`, the backdrop will stop propagation on tap. |
| **Attribute** | `stop-propagation` |
| **Type** | `boolean` |
| **Default** | `true` |

### tappable

| | |
| --- | --- |
| **Description** | If `true`, the backdrop will can be clicked and will emit the `ionBackdropTap` event. |
| **Attribute** | `tappable` |
| **Type** | `boolean` |
| **Default** | `true` |

### visible

| | |
| --- | --- |
| **Description** | If `true`, the backdrop will be visible. This property controls whether or not the backdrop's default background is shown. It does not control whether or not the backdrop blocks interaction, and it does not override a custom background set on `ion-backdrop`. |
| **Attribute** | `visible` |
| **Type** | `boolean` |
| **Default** | `true` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionBackdropTap`  | Emitted when the backdrop is tapped. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

No slots available for this component.
