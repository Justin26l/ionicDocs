# ion-toolbar

URL: https://ionicframework.com/docs/api/toolbar

Version: v8

[shadow](/docs/reference/glossary#shadow)

Toolbars are generally positioned above or below content and provide content and actions for the current screen. When placed within the [content](./content.mdx), toolbars will scroll with the content.

Toolbars can contain several different components including titles, buttons, icons, back buttons, menu buttons, searchbars, segments, progress bars, and more.

## Basic Usage

It is recommended to put a toolbar inside of a [header](./header.mdx) or [footer](./footer.mdx) for proper positioning. When a toolbar is placed in a header it will appear fixed at the top of the content. When it is placed in a footer it will appear fixed at the bottom. Fullscreen content will scroll behind a toolbar in a header or footer. A [title](./title.mdx) component can be used to display text inside of the toolbar.

**React**

```tsx
import React from 'react';
import { IonFooter, IonHeader, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Header Toolbar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonFooter>
        <IonToolbar>
          <IonTitle>Footer Toolbar</IonTitle>
        </IonToolbar>
      </IonFooter>
    </>
  );
}
export default Example;
```

## Buttons in Toolbars

Buttons placed in a toolbar should be placed inside of the [buttons](./buttons.mdx) component. The buttons component can be positioned inside of the toolbar using a named [slot](#slots). The `"primary"` and `"secondary"` slots behave differently in `ios` and `md` mode.

The buttons component can wrap a standard [button](./button.mdx), [back button](./back-button.mdx), [menu button](./menu-button.mdx), or several of any of them. A button in a toolbar is styled to be clear by default, but this can be changed using the [`fill`](./button.mdx#fill) property on the button. The properties included on back button and menu button in this example are for display purposes; refer to their respective documentation for proper usage.

**React**

```tsx
import React from 'react';
import { IonBackButton, IonButton, IonButtons, IonIcon, IonMenuButton, IonTitle, IonToolbar } from '@ionic/react';
import { create, ellipsisHorizontal, ellipsisVertical, helpCircle, search, personCircle, star } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonToolbar>
        <IonButtons slot="start">
          <IonButton>Start</IonButton>
        </IonButtons>
        <IonTitle>Start / End Buttons</IonTitle>
        <IonButtons slot="end">
          <IonButton>End</IonButton>
        </IonButtons>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="secondary">
          <IonButton>Secondary</IonButton>
        </IonButtons>
        <IonButtons slot="primary">
          <IonButton>Primary</IonButton>
        </IonButtons>
        <IonTitle>Primary / Secondary Buttons</IonTitle>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="secondary">
          <IonButton>
            <IonIcon slot="icon-only" icon={personCircle}></IonIcon>
          </IonButton>
          <IonButton>
            <IonIcon slot="icon-only" icon={search}></IonIcon>
          </IonButton>
        </IonButtons>
        <IonButtons slot="primary">
          <IonButton>
            <IonIcon slot="icon-only" ios={ellipsisHorizontal} md={ellipsisVertical}></IonIcon>
          </IonButton>
        </IonButtons>
        <IonTitle>Icon Buttons</IonTitle>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="secondary">
          <IonButton fill="solid">
            <IonIcon slot="start" icon={personCircle}></IonIcon>
            Contact
          </IonButton>
        </IonButtons>
        <IonButtons slot="primary">
          <IonButton fill="solid">
            Help
            <IonIcon slot="end" icon={helpCircle}></IonIcon>
          </IonButton>
        </IonButtons>
        <IonTitle>Solid Buttons</IonTitle>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="secondary">
          <IonButton fill="outline">
            <IonIcon slot="start" icon={star}></IonIcon>
            Star
          </IonButton>
        </IonButtons>
        <IonButtons slot="primary">
          <IonButton fill="outline">
            Edit
            <IonIcon slot="end" icon={create}></IonIcon>
          </IonButton>
        </IonButtons>
        <IonTitle>Outline Buttons</IonTitle>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="start">
          <IonBackButton defaultHref="#"></IonBackButton>
        </IonButtons>
        <IonTitle>Back Button</IonTitle>
      </IonToolbar>

      <IonToolbar>
        <IonButtons slot="start">
          <IonMenuButton autoHide={false}></IonMenuButton>
        </IonButtons>
        <IonTitle>Menu Button</IonTitle>
      </IonToolbar>
    </>
  );
}
export default Example;
```

## Searchbars in Toolbars

A [searchbar](./searchbar.mdx) can be placed inside of a toolbar to search through the content. It should be the only child component of the toolbar, and will take up the full width and height.

**React**

```tsx
import React from 'react';
import { IonHeader, IonSearchbar, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <IonHeader>
      <IonToolbar>
        <IonTitle>Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar>
        <IonSearchbar></IonSearchbar>
      </IonToolbar>
    </IonHeader>
  );
}
export default Example;
```

## Segments in Toolbars

[Segments](./segment.mdx) are generally used in toolbars to toggle between two different content views on the same page. They can be placed in a toolbar with other components, such as buttons, but should not be placed alongside a title.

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

## Progress Bars in Toolbars

A [progress bar](./progress-bar.mdx) is used as a loading indicator to show an ongoing process in an app. Progress bars can be placed with any other components inside of a toolbar as they will align with the bottom of the toolbar.

**React**

```tsx
import React from 'react';
import { IonHeader, IonProgressBar, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <IonHeader>
      <IonToolbar>
        <IonTitle>Toolbar</IonTitle>
        <IonProgressBar type="indeterminate"></IonProgressBar>
      </IonToolbar>
    </IonHeader>
  );
}
export default Example;
```

## Theming

### Colors

**React**

```tsx
import React from 'react';
import { IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <>
      <IonToolbar>
        <IonTitle>Default Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="primary">
        <IonTitle>Primary Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="secondary">
        <IonTitle>Secondary Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="tertiary">
        <IonTitle>Tertiary Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="success">
        <IonTitle>Success Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="warning">
        <IonTitle>Warning Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="danger">
        <IonTitle>Danger Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="light">
        <IonTitle>Light Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="medium">
        <IonTitle>Medium Toolbar</IonTitle>
      </IonToolbar>
      <IonToolbar color="dark">
        <IonTitle>Dark Toolbar</IonTitle>
      </IonToolbar>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonTitle, IonToolbar } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <IonToolbar>
      <IonTitle>Custom Toolbar</IonTitle>
    </IonToolbar>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-toolbar {
  --background: #19422d;
  --color: white;

  --border-color: #f24aec;
  --border-width: 4px 0;
  --border-style: double;

  --min-height: 80px;
  --padding-top: 20px;
  --padding-bottom: 20px;
}
```

## Borders

In `md` mode, the `<ion-header>` will receive a box-shadow on the bottom, and the `<ion-footer>` will receive a box-shadow on the top. In `ios` mode, the `<ion-header>` will receive a border on the bottom, and the `<ion-footer>` will receive a border on the top.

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

| Name | Description |
| --- | --- |
| `background` | The background of the toolbar, covering the entire area behind the toolbar content. |
| `container` | The container that wraps all toolbar content, including the default slot and named slot content. |
| `content` | The container for the default slot, wrapping content provided without a named slot. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the toolbar |
| `--border-color` | Color of the toolbar border |
| `--border-style` | Style of the toolbar border |
| `--border-width` | Width of the toolbar border |
| `--color` | Color of the toolbar text |
| `--min-height` | Minimum height of the toolbar |
| `--opacity` | Opacity of the toolbar background |
| `--padding-bottom` | Bottom padding of the toolbar |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the toolbar |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the toolbar |
| `--padding-top` | Top padding of the toolbar |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the toolbar |
| `--border-color` | Color of the toolbar border |
| `--border-style` | Style of the toolbar border |
| `--border-width` | Width of the toolbar border |
| `--color` | Color of the toolbar text |
| `--min-height` | Minimum height of the toolbar |
| `--opacity` | Opacity of the toolbar background |
| `--padding-bottom` | Bottom padding of the toolbar |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the toolbar |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the toolbar |
| `--padding-top` | Top padding of the toolbar |

## Slots

| Name | Description |
| --- | --- |
|  | Content is placed between the named slots if provided without a slot. |
| `end` | Content is placed to the right of the toolbar text in LTR, and to the left in RTL. |
| `primary` | Content is placed to the right of the toolbar text in `ios` mode, and to the far right in `md` mode. |
| `secondary` | Content is placed to the left of the toolbar text in `ios` mode, and directly to the right in `md` mode. |
| `start` | Content is placed to the left of the toolbar text in LTR, and to the right in RTL. |
