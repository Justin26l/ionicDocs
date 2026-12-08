# ion-img

URL: https://ionicframework.com/docs/api/img

Version: v9

[shadow](/docs/reference/glossary#shadow)

:::warning[Deprecated]

`ion-img` is deprecated and will be removed in Ionic 10. Use a native `<img>` tag with [loading="lazy"](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img#loading) instead. Refer to the [migration guide](../updating/9-0.mdx#img) for details on replacing events and styling.

:::

Img is a tag that will lazily load an image whenever the tag is in the viewport. This is extremely useful when generating a large list as images are only loaded when they're visible. The component uses [Intersection Observer](https://caniuse.com/#feat=intersectionobserver) internally, which is supported in most modern browsers, but falls back to a `setTimeout` when it is not supported.

## Basic Usage

**Angular · `src/app/example.component.html`**

```html
<ion-img
  src="https://docs-demo.ionic.io/assets/madison.jpg"
  alt="The Wisconsin State Capitol building in Madison, WI at night"
></ion-img>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonImg } from '@ionic/angular';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonImg],
})
export class ExampleComponent {}
```

## Properties

### alt

| | |
| --- | --- |
| **Description** | This attribute defines the alternative text describing the image. Users will see this text displayed if the image URL is wrong, the image is not in one of the supported formats, or if the image is not yet downloaded. |
| **Attribute** | `alt` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### src

| | |
| --- | --- |
| **Description** | The image URL. This attribute is mandatory for the `<img>` element. |
| **Attribute** | `src` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionError`  | Emitted when the img fails to load | `true` |
| `ionImgDidLoad`  | Emitted when the image has finished loading | `true` |
| `ionImgWillLoad`  | Emitted when the img src has been set | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `image` | The inner `img` element. |

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

No slots available for this component.
