# ion-toolbar

URL: https://ionicframework.com/docs/api/toolbar

Version: v8

[shadow](/docs/reference/glossary#shadow)

Toolbars are generally positioned above or below content and provide content and actions for the current screen. When placed within the [content](./content.mdx), toolbars will scroll with the content.

Toolbars can contain several different components including titles, buttons, icons, back buttons, menu buttons, searchbars, segments, progress bars, and more.

## Basic Usage

It is recommended to put a toolbar inside of a [header](./header.mdx) or [footer](./footer.mdx) for proper positioning. When a toolbar is placed in a header it will appear fixed at the top of the content. When it is placed in a footer it will appear fixed at the bottom. Fullscreen content will scroll behind a toolbar in a header or footer. A [title](./title.mdx) component can be used to display text inside of the toolbar.

**Vue**

```html
<template>
  <ion-header>
    <ion-toolbar>
      <ion-title>Header Toolbar</ion-title>
    </ion-toolbar>
  </ion-header>

  <ion-footer>
    <ion-toolbar>
      <ion-title>Footer Toolbar</ion-title>
    </ion-toolbar>
  </ion-footer>
</template>

<script setup lang="ts">
  import { IonFooter, IonHeader, IonTitle, IonToolbar } from '@ionic/vue';
</script>
```

## Buttons in Toolbars

Buttons placed in a toolbar should be placed inside of the [buttons](./buttons.mdx) component. The buttons component can be positioned inside of the toolbar using a named [slot](#slots). The `"primary"` and `"secondary"` slots behave differently in `ios` and `md` mode.

The buttons component can wrap a standard [button](./button.mdx), [back button](./back-button.mdx), [menu button](./menu-button.mdx), or several of any of them. A button in a toolbar is styled to be clear by default, but this can be changed using the [`fill`](./button.mdx#fill) property on the button. The properties included on back button and menu button in this example are for display purposes; refer to their respective documentation for proper usage.

**Vue**

```html
<template>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-button> Start </ion-button>
    </ion-buttons>
    <ion-title>Start / End Buttons</ion-title>
    <ion-buttons slot="end">
      <ion-button> End </ion-button>
    </ion-buttons>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="secondary">
      <ion-button> Secondary </ion-button>
    </ion-buttons>
    <ion-buttons slot="primary">
      <ion-button> Primary </ion-button>
    </ion-buttons>
    <ion-title>Primary / Secondary Buttons</ion-title>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="secondary">
      <ion-button>
        <ion-icon slot="icon-only" :icon="personCircle"></ion-icon>
      </ion-button>
      <ion-button>
        <ion-icon slot="icon-only" :icon="search"></ion-icon>
      </ion-button>
    </ion-buttons>
    <ion-buttons slot="primary">
      <ion-button>
        <ion-icon slot="icon-only" :ios="ellipsisHorizontal" :md="ellipsisVertical"></ion-icon>
      </ion-button>
    </ion-buttons>
    <ion-title>Icon Buttons</ion-title>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="secondary">
      <ion-button fill="solid">
        <ion-icon slot="start" :icon="personCircle"></ion-icon>
        Contact
      </ion-button>
    </ion-buttons>
    <ion-buttons slot="primary">
      <ion-button fill="solid">
        Help
        <ion-icon slot="end" :icon="helpCircle"></ion-icon>
      </ion-button>
    </ion-buttons>
    <ion-title>Solid Buttons</ion-title>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="secondary">
      <ion-button fill="outline">
        <ion-icon slot="start" :icon="star"></ion-icon>
        Star
      </ion-button>
    </ion-buttons>
    <ion-buttons slot="primary">
      <ion-button fill="outline">
        Edit
        <ion-icon slot="end" :icon="create"></ion-icon>
      </ion-button>
    </ion-buttons>
    <ion-title>Outline Buttons</ion-title>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="#"></ion-back-button>
    </ion-buttons>
    <ion-title>Back Button</ion-title>
  </ion-toolbar>

  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-menu-button :auto-hide="false"></ion-menu-button>
    </ion-buttons>
    <ion-title>Menu Button</ion-title>
  </ion-toolbar>
</template>

<script setup lang="ts">
  import { IonBackButton, IonButton, IonButtons, IonIcon, IonMenuButton, IonTitle, IonToolbar } from '@ionic/vue';
  import { create, ellipsisHorizontal, ellipsisVertical, helpCircle, search, personCircle, star } from 'ionicons/icons';
</script>
```

## Searchbars in Toolbars

A [searchbar](./searchbar.mdx) can be placed inside of a toolbar to search through the content. It should be the only child component of the toolbar, and will take up the full width and height.

**Vue**

```html
<template>
  <ion-header>
    <ion-toolbar>
      <ion-title>Toolbar</ion-title>
    </ion-toolbar>
    <ion-toolbar>
      <ion-searchbar></ion-searchbar>
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
  import { IonHeader, IonSearchbar, IonTitle, IonToolbar } from '@ionic/vue';
</script>
```

## Segments in Toolbars

[Segments](./segment.mdx) are generally used in toolbars to toggle between two different content views on the same page. They can be placed in a toolbar with other components, such as buttons, but should not be placed alongside a title.

**Vue**

```html
<template>
  <ion-header>
    <ion-toolbar>
      <ion-segment value="all">
        <ion-segment-button value="all">
          <ion-label>All</ion-label>
        </ion-segment-button>
        <ion-segment-button value="favorites">
          <ion-label>Favorites</ion-label>
        </ion-segment-button>
      </ion-segment>
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
  import { IonHeader, IonLabel, IonSegment, IonSegmentButton, IonTitle, IonToolbar } from '@ionic/vue';
</script>
```

## Progress Bars in Toolbars

A [progress bar](./progress-bar.mdx) is used as a loading indicator to show an ongoing process in an app. Progress bars can be placed with any other components inside of a toolbar as they will align with the bottom of the toolbar.

**Vue**

```html
<template>
  <ion-header>
    <ion-toolbar>
      <ion-title>Toolbar</ion-title>
      <ion-progress-bar type="indeterminate"></ion-progress-bar>
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
  import { IonHeader, IonProgressBar, IonTitle, IonToolbar } from '@ionic/vue';
</script>
```

## Theming

### Colors

**Vue**

```html
<template>
  <ion-toolbar>
    <ion-title>Default Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="primary">
    <ion-title>Primary Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="secondary">
    <ion-title>Secondary Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="tertiary">
    <ion-title>Tertiary Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="success">
    <ion-title>Success Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="warning">
    <ion-title>Warning Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="danger">
    <ion-title>Danger Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="light">
    <ion-title>Light Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="medium">
    <ion-title>Medium Toolbar</ion-title>
  </ion-toolbar>
  <ion-toolbar color="dark">
    <ion-title>Dark Toolbar</ion-title>
  </ion-toolbar>
</template>

<script setup lang="ts">
  import { IonTitle, IonToolbar } from '@ionic/vue';
</script>
```

### CSS Custom Properties

**Vue**

```html
<template>
  <ion-toolbar>
    <ion-title>Custom Toolbar</ion-title>
  </ion-toolbar>
</template>

<script setup lang="ts">
  import { IonTitle, IonToolbar } from '@ionic/vue';
</script>

<style scoped>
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
</style>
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
