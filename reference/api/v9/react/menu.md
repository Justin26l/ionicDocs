# ion-menu

URL: https://ionicframework.com/docs/api/menu

Version: v9

[shadow](/docs/reference/glossary#shadow)

The menu component is a navigation drawer that slides in from the side of the current view. By default, it uses the start side, making it slide in from the left for LTR and right for RTL, but the side can be overridden. The menu will be displayed differently based on the mode, however the display type can be changed to any of the available menu types.

The menu element should be a sibling to the root content element. There can be any number of menus attached to the content. These can be controlled from the templates, or programmatically using the `MenuController`.

## Basic Usage

**React**

```tsx
import React from 'react';
import { IonButtons, IonContent, IonHeader, IonMenu, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
function Example() {
  return (
    <>
      <IonMenu contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu Content</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the menu content.</IonContent>
      </IonMenu>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonMenuButton></IonMenuButton>
            </IonButtons>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">Tap the button in the toolbar to open the menu.</IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

## Menu Toggle

The [menu toggle](./menu-toggle.mdx) component can be used to create custom button that can open or close the menu.

**React**

```tsx
import React from 'react';
import { IonButton, IonContent, IonHeader, IonMenu, IonMenuToggle, IonPage, IonTitle, IonToolbar } from '@ionic/react';
function Example() {
  return (
    <>
      <IonMenu contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu Content</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonMenuToggle>
            <IonButton>Click to close the menu</IonButton>
          </IonMenuToggle>
        </IonContent>
      </IonMenu>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonMenuToggle>
            <IonButton>Click to open the menu</IonButton>
          </IonMenuToggle>
        </IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

## Menu Types

The `type` property can be used to customize how menus display in your application.

**React**

```tsx
import React, { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonMenu,
  IonMenuToggle,
  IonPage,
  IonRadio,
  IonRadioGroup,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import type { RadioGroupCustomEvent } from '@ionic/react';

function Example() {
  const [menuType, setMenuType] = useState('overlay');

  return (
    <>
      <IonMenu type={menuType} contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu Content</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonMenuToggle>
            <IonButton>Click to close the menu</IonButton>
          </IonMenuToggle>
        </IonContent>
      </IonMenu>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <h2>Select an overlay type:</h2>
          <IonRadioGroup
            value={menuType}
            onIonChange={(event: RadioGroupCustomEvent) => {
              setMenuType(event.detail.value);
            }}
          >
            <IonItem>
              <IonRadio value="overlay">
                <code>overlay</code>
              </IonRadio>
            </IonItem>
            <IonItem>
              <IonRadio value="reveal">
                <code>reveal</code>
              </IonRadio>
            </IonItem>
            <IonItem>
              <IonRadio value="push">
                <code>push</code>
              </IonRadio>
            </IonItem>
          </IonRadioGroup>
          <br />
          <IonMenuToggle>
            <IonButton>Click to open the menu</IonButton>
          </IonMenuToggle>
        </IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

## Menu Sides

Menus are displayed on the `"start"` side by default. In apps that use left-to-right direction, this is the left side, and in right-to-left apps, this will be the right side. Menus can also be set to display on the `"end"` side, which is the opposite of `"start"`.

If menus on both sides are needed in an app, the menu can be opened by passing the `side` value to the `open` method on `MenuController`. If a side is not provided, the menu on the `"start"` side will be opened. Refer to the [multiple menus](#multiple-menus) section below for an example using `MenuController`.

**React**

```tsx
import React from 'react';
import { IonButtons, IonContent, IonHeader, IonMenu, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
function Example() {
  return (
    <>
      <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu Content</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the menu content.</IonContent>
      </IonMenu>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton></IonMenuButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">Tap the button in the toolbar to open the menu.</IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

## Multiple Menus

When multiple menus exist on the same side, we need refer to them by ID instead of side. Otherwise, the wrong menu may be activated.

**React**

```tsx
import React from 'react';
import { IonButton, IonContent, IonHeader, IonMenu, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { menuController } from '@ionic/core/components';

function Example() {
  async function openFirstMenu() {
    /**
     * Open the menu by menu-id
     * We refer to the menu using an ID
     * because multiple "start" menus exist.
     */
    await menuController.open('first-menu');
  }

  async function openSecondMenu() {
    /**
     * Open the menu by menu-id
     * We refer to the menu using an ID
     * because multiple "start" menus exist.
     */
    await menuController.open('second-menu');
  }

  async function openEndMenu() {
    /**
     * Open the menu by side
     * We can refer to the menu by side
     * here because only one "end" menu exists
     */
    await menuController.open('end');
  }

  return (
    <>
      <IonMenu menuId="first-menu" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>First Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the first menu content.</IonContent>
      </IonMenu>

      <IonMenu menuId="second-menu" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Second Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the second menu content.</IonContent>
      </IonMenu>

      <IonMenu side="end" contentId="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>End Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the end menu content.</IonContent>
      </IonMenu>

      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <p>Tap a button below to open a specific menu.</p>

          <IonButton expand="block" onClick={openFirstMenu}>
            Open First Menu
          </IonButton>
          <IonButton expand="block" onClick={openSecondMenu}>
            Open Second Menu
          </IonButton>
          <IonButton expand="block" onClick={openEndMenu}>
            Open End Menu
          </IonButton>
        </IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

## Theming

### CSS Shadow Parts

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonButtons, IonContent, IonHeader, IonMenu, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonMenu contentId="main-content">
        <IonHeader>
          <IonToolbar color="tertiary">
            <IonTitle>Menu Content</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">This is the menu content.</IonContent>
      </IonMenu>
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonMenuButton></IonMenuButton>
            </IonButtons>
            <IonTitle>Menu</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">Tap the button in the toolbar to open the menu.</IonContent>
      </IonPage>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-menu::part(backdrop) {
  background-color: rgba(255, 0, 255, 0.5);
}

ion-menu::part(container) {
  border-radius: 0 20px 20px 0;

  box-shadow: 4px 0px 16px rgba(255, 0, 255, 0.18);
}
```

## Interfaces

### MenuCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface MenuCustomEvent<T = any> extends CustomEvent {
  detail: T;
  target: HTMLIonMenuElement;
}
```

## Properties

### contentId

| | |
| --- | --- |
| **Description** | The `id` of the main content. When using a router this is typically `ion-router-outlet`. When not using a router, this is typically your main view's `ion-content`. This is not the id of the `ion-content` inside of your `ion-menu`. |
| **Attribute** | `content-id` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the menu is disabled. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### maxEdgeStart

| | |
| --- | --- |
| **Description** | The edge threshold for dragging the menu open. If a drag/swipe happens over this value, the menu is not triggered. |
| **Attribute** | `max-edge-start` |
| **Type** | `number` |
| **Default** | `50` |

### menuId

| | |
| --- | --- |
| **Description** | An id for the menu. |
| **Attribute** | `menu-id` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### side

| | |
| --- | --- |
| **Description** | Which side of the view the menu should be placed. |
| **Attribute** | `side` |
| **Type** | `"end" ｜ "start"` |
| **Default** | `'start'` |

### swipeGesture

| | |
| --- | --- |
| **Description** | If `true`, swiping the menu is enabled. |
| **Attribute** | `swipe-gesture` |
| **Type** | `boolean` |
| **Default** | `true` |

### type

| | |
| --- | --- |
| **Description** | The display type of the menu. Available options: `"overlay"`, `"reveal"`, `"push"`. |
| **Attribute** | `type` |
| **Type** | `"overlay" ｜ "push" ｜ "reveal" ｜ undefined` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionDidClose`  | Emitted when the menu is closed. | `true` |
| `ionDidOpen`  | Emitted when the menu is open. | `true` |
| `ionWillClose`  | Emitted when the menu is about to be closed. | `true` |
| `ionWillOpen`  | Emitted when the menu is about to be opened. | `true` |

## Methods

### close

| | |
| --- | --- |
| **Description** | Closes the menu. If the menu is already closed or it can't be closed, it returns `false`. |
| **Signature** | `close(animated?: boolean, role?: string) => Promise<boolean>` |
| **Parameters** | **animated**: If `true`, the menu will animate when closing. If `false`, the menu will close instantly without animation. Defaults to `true`.<br/>**role**: The role of the element that is closing the menu. This can be useful in a button handler for determining which button was clicked to close the menu. Some examples include: `"cancel"`, `"destructive"`, `"selected"`, and `"backdrop"`. |

### isActive

| | |
| --- | --- |
| **Description** | Returns `true` if the menu is active.<br /><br />A menu is active when it can be opened or closed, meaning it's enabled and it's not part of a `ion-split-pane`. |
| **Signature** | `isActive() => Promise<boolean>` |

### isOpen

| | |
| --- | --- |
| **Description** | Returns `true` is the menu is open. |
| **Signature** | `isOpen() => Promise<boolean>` |

### open

| | |
| --- | --- |
| **Description** | Opens the menu. If the menu is already open or it can't be opened, it returns `false`. |
| **Signature** | `open(animated?: boolean) => Promise<boolean>` |
| **Parameters** | **animated**: If `true`, the menu will animate when opening. If `false`, the menu will open instantly without animation. Defaults to `true`. |

### setOpen

| | |
| --- | --- |
| **Description** | Opens or closes the menu. If the operation can't be completed successfully, it returns `false`. |
| **Signature** | `setOpen(shouldOpen: boolean, animated?: boolean, role?: string) => Promise<boolean>` |
| **Parameters** | **shouldOpen**: If `true`, the menu will open. If `false`, the menu will close.<br/>**animated**: If `true`, the menu will animate when opening/closing. If `false`, the menu will open/close instantly without animation.<br/>**role**: The role of the element that is closing the menu. |

### toggle

| | |
| --- | --- |
| **Description** | Toggles the menu. If the menu is already open, it will try to close, otherwise it will try to open it. If the operation can't be completed successfully, it returns `false`. |
| **Signature** | `toggle(animated?: boolean) => Promise<boolean>` |
| **Parameters** | **animated**: If `true`, the menu will animate when opening/closing. If `false`, the menu will open/close instantly without animation. Defaults to `true`. |

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `backdrop` | The backdrop that appears over the main content when the menu is open. |
| `container` | The container for the menu content. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the menu |
| `--height` | Height of the menu |
| `--max-height` | Maximum height of the menu |
| `--max-width` | Maximum width of the menu |
| `--min-height` | Minimum height of the menu |
| `--min-width` | Minimum width of the menu |
| `--width` | Width of the menu |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the menu |
| `--height` | Height of the menu |
| `--max-height` | Maximum height of the menu |
| `--max-width` | Maximum width of the menu |
| `--min-height` | Minimum height of the menu |
| `--min-width` | Minimum width of the menu |
| `--width` | Width of the menu |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
