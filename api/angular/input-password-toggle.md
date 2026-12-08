# ion-input-password-toggle

URL: https://ionicframework.com/docs/api/input-password-toggle

Version: v8

[shadow](/docs/reference/glossary#shadow)

The InputPasswordToggle component is a companion component to [Input](./input.mdx). It allows users to toggle the visibility of text in a password input.

## Basic Usage

:::info

InputPasswordToggle must be used with an [Input](./input.mdx) that has its [`type`](./input.mdx#prop-type) property set to either `'text'` or `'password'`.

Using any other `type` will cause a warning to be logged.

:::

**Angular · `src/app/example.component.html`**

```html
<ion-input type="password" label="Password" value="NeverGonnaGiveYouUp">
  <ion-input-password-toggle slot="end"></ion-input-password-toggle>
</ion-input>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonInput, IonInputPasswordToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonInput, IonInputPasswordToggle],
})
export class ExampleComponent {}
```

## Properties

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### hideIcon

| | |
| --- | --- |
| **Description** | The icon that can be used to represent hiding a password. If not set, the "eyeOff" Ionicon will be used. |
| **Attribute** | `hide-icon` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### showIcon

| | |
| --- | --- |
| **Description** | The icon that can be used to represent showing a password. If not set, the "eye" Ionicon will be used. |
| **Attribute** | `show-icon` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

No slots available for this component.
