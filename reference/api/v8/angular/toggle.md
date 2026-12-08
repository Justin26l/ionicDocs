# ion-toggle

URL: https://ionicframework.com/docs/api/toggle

Version: v8

[shadow](/docs/reference/glossary#shadow)

Toggles are switches that change the state of a single option. They can be switched on or off by pressing or swiping them. Toggles can also be checked programmatically by setting the `checked` property.

## Basic Usage

**Angular · `src/app/example.component.html`**

```html
<ion-toggle>Default Toggle</ion-toggle><br /><br />
<ion-toggle [checked]="true">Checked Toggle</ion-toggle><br /><br />
<ion-toggle [disabled]="true">Disabled Toggle</ion-toggle><br /><br />
<ion-toggle [checked]="true" [disabled]="true">Disabled Checked Toggle</ion-toggle>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

## On / Off Labels

Toggles can enable on/off labels by setting the `enableOnOffLabels` property. This is important for accessibility as it makes it easier to differentiate between a checked and unchecked toggle.

**Angular · `src/app/example.component.html`**

```html
<ion-toggle [enableOnOffLabels]="true">Enable Notifications</ion-toggle>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

## Toggles in a List

Toggles can also be used in a list view by using the [Item](./item.mdx) and [List](./list.mdx) components.

**Angular · `src/app/example.component.html`**

```html
<ion-list>
  <ion-item>
    <ion-toggle>Receive Push Notifications</ion-toggle>
  </ion-item>
  <ion-item>
    <ion-toggle>Receive Emails</ion-toggle>
  </ion-item>
  <ion-item>
    <ion-toggle>Receive Text Messages</ion-toggle>
  </ion-item>
</ion-list>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonItem, IonList, IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonItem, IonList, IonToggle],
})
export class ExampleComponent {}
```

## Label Placement

Developers can use the `labelPlacement` property to control how the label is placed relative to the control.

**Angular · `src/app/example.component.html`**

```html
<ion-toggle labelPlacement="start">Label at the Start</ion-toggle><br /><br />
<ion-toggle labelPlacement="end">Label at the End</ion-toggle><br /><br />
<ion-toggle labelPlacement="fixed">Fixed Width Label</ion-toggle><br /><br />
<ion-toggle labelPlacement="stacked">Stacked Label</ion-toggle>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

## Alignment

Developers can use the `alignment` property to control how the label and control are aligned on the cross axis. This property mirrors the flexbox `align-items` property.

:::note

Stacked toggles can be aligned using the `alignment` property. This can be useful when the label and control need to be centered horizontally.

:::

**Angular · `src/app/example.component.html`**

```html
<ion-toggle labelPlacement="stacked" alignment="start">Aligned to the Start</ion-toggle><br /><br />
<ion-toggle labelPlacement="stacked" alignment="center">Aligned to the Center</ion-toggle>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

## Justification

Developers can use the `justify` property to control how the label and control are packed on a line.

**Angular · `src/app/example.component.html`**

```html
<ion-list>
  <ion-item>
    <ion-toggle justify="start">Packed at the Start of Line</ion-toggle>
  </ion-item>
  <ion-item>
    <ion-toggle justify="end">Packed at the End of Line</ion-toggle>
  </ion-item>
  <ion-item>
    <ion-toggle justify="space-between">Space Between Label and Control</ion-toggle>
  </ion-item>
</ion-list>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonItem, IonList, IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonItem, IonList, IonToggle],
})
export class ExampleComponent {}
```

## Helper & Error Text

Helper and error text can be used inside of a toggle with the `helperText` and `errorText` property. The error text will not be displayed unless the `ion-invalid` and `ion-touched` classes are added to the `ion-toggle`. This ensures errors are not shown before the user has a chance to enter data.

In Angular, this is done automatically through form validation. In JavaScript, React and Vue, the class needs to be manually added based on your own validation.

**Angular · `src/app/example.component.html`**

```html
<form [formGroup]="myForm">
  <ion-toggle
    formControlName="wifi"
    helperText="Enable to connect to available networks"
    errorText="Must be enabled to access the internet"
    justify="space-between"
    (ionChange)="onChange()"
  >
    Wi-Fi
  </ion-toggle>
</form>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  imports: [IonToggle, ReactiveFormsModule],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css',
})
export class ExampleComponent {
  myForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      wifi: [true, Validators.requiredTrue],
    });
  }

  onChange() {
    // Mark the control as touched to trigger the error message
    // without requiring the toggle to be blurred first
    this.myForm.get('wifi')!.markAsTouched();
  }
}
```

## Theming

### Colors

**Angular · `src/app/example.component.html`**

```html
<ion-toggle aria-label="Primary toggle" color="primary" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Secondary toggle" color="secondary" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Tertiary toggle" color="tertiary" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Success toggle" color="success" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Warning toggle" color="warning" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Danger toggle" color="danger" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Light toggle" color="light" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Medium toggle" color="medium" [checked]="true"></ion-toggle>
<ion-toggle aria-label="Dark toggle" color="dark" [checked]="true"></ion-toggle>
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

### CSS Custom Properties

CSS custom properties can be combined with standard CSS to target different parts of a toggle. We can modify the `width` and `height` of the toggle directly to change the size of the track, while using the `--handle-width` and `--handle-height` custom properties to customize the handle size.

**Angular · `src/app/example.component.html`**

```html
<ion-toggle aria-label="Enable Notifications"></ion-toggle>
<ion-toggle [checked]="true" aria-label="Enable Notifications"></ion-toggle>
```

**Angular · `src/app/example.component.css`**

```css
ion-toggle {
  padding: 12px;

  --track-background: #ddd;
  --track-background-checked: #ddd;

  --handle-background: #eb7769;
  --handle-background-checked: #95c34e;

  --handle-width: 25px;
  --handle-height: 27px;
  --handle-max-height: auto;
  --handle-spacing: 6px;

  --handle-border-radius: 4px;
  --handle-box-shadow: none;
}

ion-toggle::part(track) {
  height: 10px;
  width: 65px;

  /* Required for iOS handle to overflow the height of the track */
  overflow: visible;
}
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

### CSS Shadow Parts

We can further customize toggle by targeting specific shadow parts that are exposed. Any CSS property on these parts can be styled and they can also be combined with CSS custom properties.

**Angular · `src/app/example.component.html`**

```html
<ion-toggle aria-label="Enable Notifications"></ion-toggle>
<ion-toggle [checked]="true" aria-label="Enable Notifications"></ion-toggle>
```

**Angular · `src/app/example.component.css`**

```css
ion-toggle {
  padding: 12px;

  --handle-width: 25px;
  --handle-height: 27px;
  --handle-max-height: auto;
  --handle-spacing: 6px;

  contain: none;
}

ion-toggle::part(track),
ion-toggle.toggle-checked::part(track) {
  height: 10px;
  width: 65px;

  background: #ddd;

  /* Required for iOS handle to overflow the height of the track */
  overflow: visible;
}

ion-toggle::part(handle) {
  background: #eb7769;

  border-radius: 4px;
  box-shadow: none;
}

ion-toggle.toggle-checked::part(handle) {
  background: #95c34e;
}
```

**Angular · `src/app/example.component.ts`**

```ts
import { Component } from '@angular/core';
import { IonToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonToggle],
})
export class ExampleComponent {}
```

## Interfaces

### ToggleChangeEventDetail

```typescript
interface ToggleChangeEventDetail<T = any> {
  value: T;
  checked: boolean;
}
```

### ToggleCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface ToggleCustomEvent<T = any> extends CustomEvent {
  detail: ToggleChangeEventDetail<T>;
  target: HTMLIonToggleElement;
}
```

## Properties

### alignment

| | |
| --- | --- |
| **Description** | How to control the alignment of the toggle and label on the cross axis. `"start"`: The label and control will appear on the left of the cross axis in LTR, and on the right side in RTL. `"center"`: The label and control will appear at the center of the cross axis in both LTR and RTL. Setting this property will change the toggle `display` to `block`. |
| **Attribute** | `alignment` |
| **Type** | `"center" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### checked

| | |
| --- | --- |
| **Description** | If `true`, the toggle is selected. |
| **Attribute** | `checked` |
| **Type** | `boolean` |
| **Default** | `false` |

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
| **Description** | If `true`, the user cannot interact with the toggle. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### enableOnOffLabels

| | |
| --- | --- |
| **Description** | Enables the on/off accessibility switch labels within the toggle. |
| **Attribute** | `enable-on-off-labels` |
| **Type** | `boolean ｜ undefined` |
| **Default** | `config.get('toggleOnOffLabels')` |

### errorText

| | |
| --- | --- |
| **Description** | Text that is placed under the toggle label and displayed when an error is detected. |
| **Attribute** | `error-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### helperText

| | |
| --- | --- |
| **Description** | Text that is placed under the toggle label and displayed when no error is detected. |
| **Attribute** | `helper-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### justify

| | |
| --- | --- |
| **Description** | How to pack the label and toggle within a line. `"start"`: The label and toggle will appear on the left in LTR and on the right in RTL. `"end"`: The label and toggle will appear on the right in LTR and on the left in RTL. `"space-between"`: The label and toggle will appear on opposite ends of the line with space between the two elements. Setting this property will change the toggle `display` to `block`. |
| **Attribute** | `justify` |
| **Type** | `"end" ｜ "space-between" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### labelPlacement

| | |
| --- | --- |
| **Description** | Where to place the label relative to the input. `"start"`: The label will appear to the left of the toggle in LTR and to the right in RTL. `"end"`: The label will appear to the right of the toggle in LTR and to the left in RTL. `"fixed"`: The label has the same behavior as `"start"` except it also has a fixed width. Long text will be truncated with ellipses ("..."). `"stacked"`: The label will appear above the toggle regardless of the direction. The alignment of the label can be controlled with the `alignment` property. |
| **Attribute** | `label-placement` |
| **Type** | `"end" ｜ "fixed" ｜ "stacked" ｜ "start"` |
| **Default** | `'start'` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### name

| | |
| --- | --- |
| **Description** | The name of the control, which is submitted with the form data. |
| **Attribute** | `name` |
| **Type** | `string` |
| **Default** | `this.inputId` |

### required

| | |
| --- | --- |
| **Description** | If true, screen readers will announce it as a required field. This property works only for accessibility purposes, it will not prevent the form from submitting if the value is invalid. |
| **Attribute** | `required` |
| **Type** | `boolean` |
| **Default** | `false` |

### value

| | |
| --- | --- |
| **Description** | The value of the toggle does not mean if it's checked or not, use the `checked` property for that.<br /><br />The value of a toggle is analogous to the value of a `<input type="checkbox">`, it's only used when the toggle participates in a native `<form>`. |
| **Attribute** | `value` |
| **Type** | `null ｜ string ｜ undefined` |
| **Default** | `'on'` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionBlur`  | Emitted when the toggle loses focus. | `true` |
| `ionChange`  | Emitted when the user switches the toggle on or off.<br /><br />This event will not emit when programmatically setting the `checked` property. | `true` |
| `ionFocus`  | Emitted when the toggle has focus. | `true` |

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `error-text` | Supporting text displayed beneath the toggle label when the toggle is invalid and touched. |
| `handle` | The toggle handle, or knob, used to change the checked state. |
| `helper-text` | Supporting text displayed beneath the toggle label when the toggle is valid. |
| `label` | The label text describing the toggle. |
| `supporting-text` | Supporting text displayed beneath the toggle label. |
| `track` | The background track of the toggle. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the toggle track |
| `--handle-background` | Background of the toggle handle |
| `--handle-background-checked` | Background of the toggle handle when checked |
| `--handle-border-radius` | Border radius of the toggle handle |
| `--handle-box-shadow` | Box shadow of the toggle handle |
| `--handle-height` | Height of the toggle handle |
| `--handle-max-height` | Maximum height of the toggle handle |
| `--handle-spacing` | Horizontal spacing around the toggle handle |
| `--handle-transition` | Transition of the toggle handle |
| `--handle-width` | Width of the toggle handle |
| `--track-background` | Background of the toggle track |
| `--track-background-checked` | Background of the toggle track when checked |

**MD**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the toggle track |
| `--handle-background` | Background of the toggle handle |
| `--handle-background-checked` | Background of the toggle handle when checked |
| `--handle-border-radius` | Border radius of the toggle handle |
| `--handle-box-shadow` | Box shadow of the toggle handle |
| `--handle-height` | Height of the toggle handle |
| `--handle-max-height` | Maximum height of the toggle handle |
| `--handle-spacing` | Horizontal spacing around the toggle handle |
| `--handle-transition` | Transition of the toggle handle |
| `--handle-width` | Width of the toggle handle |
| `--track-background` | Background of the toggle track |
| `--track-background-checked` | Background of the toggle track when checked |

## Slots

| Name | Description |
| --- | --- |
|  | The label text to associate with the toggle. Use the "labelPlacement" property to control where the label is placed relative to the toggle. |
