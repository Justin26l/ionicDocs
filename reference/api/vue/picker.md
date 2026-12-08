# ion-picker

URL: https://ionicframework.com/docs/api/picker

Version: v8

[shadow](/docs/reference/glossary#shadow)

A Picker displays one or more columns with options for users to choose from.

**Vue**

```html
<template>
  <ion-picker>
    <ion-picker-column value="javascript">
      <ion-picker-column-option value="" disabled="true">--</ion-picker-column-option>
      <ion-picker-column-option value="javascript">Javascript</ion-picker-column-option>
      <ion-picker-column-option value="typescript">Typescript</ion-picker-column-option>
      <ion-picker-column-option value="rust">Rust</ion-picker-column-option>
      <ion-picker-column-option value="c#">C#</ion-picker-column-option>
    </ion-picker-column>
  </ion-picker>
</template>

<script setup lang="ts">
  import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/vue';
</script>
```

## Prefix & Suffix Content

Use the `prefix` and `suffix` slots to add additional content to the picker.

**Vue**

```html
<template>
  <ion-picker>
    <ion-picker-column :value="1">
      <div slot="prefix">$</div>
      <ion-picker-column-option value="" disabled="true">--</ion-picker-column-option>
      <ion-picker-column-option :value="1">1</ion-picker-column-option>
      <ion-picker-column-option :value="2">2</ion-picker-column-option>
      <ion-picker-column-option :value="3">3</ion-picker-column-option>
      <ion-picker-column-option :value="4">4</ion-picker-column-option>
      <ion-picker-column-option :value="5">5</ion-picker-column-option>
      <div slot="suffix">USD</div>
    </ion-picker-column>
  </ion-picker>
</template>

<script setup lang="ts">
  import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/vue';
</script>
```

## Theming

### CSS Variables

The picker highlight and fade can be customized using CSS variables on `ion-picker`. Developers can customize the individual appearance of `ion-picker-column-options` by targeting them directly and using host level styling.

**Vue**

```html
<style>
  ion-picker {
    --highlight-background: var(--ion-color-dark);
    --highlight-border-radius: 50px;

    --fade-background-rgb: var(--ion-color-light-rgb);
  }

  ion-picker-column-option {
    text-transform: uppercase;
    background-size: auto auto;
    background-clip: border-box;
    background-size: 200% auto;
    color: #fff;
    background-clip: text;
    text-fill-color: transparent;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: textclip 2s linear infinite;
  }

  ion-picker-column-option[value='red'] {
    background-image: linear-gradient(-225deg, #231557 0%, #44107a 29%, #ff1361 67%, #fff800 100%);
  }
  ion-picker-column-option[value='blue'] {
    background-image: linear-gradient(-225deg, #2cd8d5 0%, #c5c1ff 56%, #ffbac3 100%);
  }
  ion-picker-column-option[value='green'] {
    background-image: linear-gradient(-225deg, #11998e 0%, #38ef7d 48%, #40e0d0 100%);
  }

  @keyframes textclip {
    to {
      background-position: 200% center;
    }
  }
</style>
<template>
  <ion-picker>
    <ion-picker-column value="red">
      <ion-picker-column-option value="" disabled="true">--</ion-picker-column-option>
      <ion-picker-column-option :value.attr="'red'">Red</ion-picker-column-option>
      <ion-picker-column-option :value.attr="'blue'">Blue</ion-picker-column-option>
      <ion-picker-column-option :value.attr="'green'">Green</ion-picker-column-option>
    </ion-picker-column>
  </ion-picker>
</template>

<script setup lang="ts">
  import { IonPicker, IonPickerColumn, IonPickerColumnOption } from '@ionic/vue';
</script>
```

## Picker in Modal

Pickers can be displayed inside of overlays, such as `ion-modal` to create a picker experience with confirmation or cancellation buttons.

**Vue**

```html
<style>
  ion-modal {
    --height: auto;

    align-items: end;
  }

  ion-picker {
    margin-bottom: var(--ion-safe-area-bottom);
  }
</style>

<template>
  <ion-button id="open-modal">Open modal</ion-button>
  <ion-modal ref="modal" trigger="open-modal" is-open="true" @didDismiss="onDidDismiss">
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button @click="modal.$el.dismiss(null, 'cancel')">Cancel</ion-button>
      </ion-buttons>
      <ion-buttons slot="end">
        <ion-button @click="modal.$el.dismiss(currentValue, 'confirm')">Done</ion-button>
      </ion-buttons>
    </ion-toolbar>
    <ion-picker>
      <ion-picker-column :value="currentValue" @ionChange="onIonChange">
        <ion-picker-column-option value="" disabled="true">--</ion-picker-column-option>
        <ion-picker-column-option value="javascript">Javascript</ion-picker-column-option>
        <ion-picker-column-option value="typescript">Typescript</ion-picker-column-option>
        <ion-picker-column-option value="rust">Rust</ion-picker-column-option>
        <ion-picker-column-option value="c#">C#</ion-picker-column-option>
      </ion-picker-column>
    </ion-picker>
  </ion-modal>
</template>

<script setup lang="ts">
  import {
    IonModal,
    IonToolbar,
    IonButtons,
    IonButton,
    IonPicker,
    IonPickerColumn,
    IonPickerColumnOption,
  } from '@ionic/vue';

  import { ref } from 'vue';

  let currentValue = 'javascript';

  const modal = ref(null);

  const onIonChange = (event: CustomEvent) => {
    currentValue = event.detail.value;
  };

  const onDidDismiss = (event: CustomEvent) => {
    console.log('didDismiss', JSON.stringify(event.detail));
  };
</script>
```

## Accessibility

### Screen Readers

Picker supports navigation using a screen reader by implementing the [`slider` role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role) on each [Picker Column](./picker-column.mdx). The following gestures can be used to navigate the Picker.

| Gesture | Function |
| --- | --- |
| Swipe Left | Move focus to the previous Picker Column. |
| Swipe Right | Move focus to the next Picker Column. |
| Swipe Up | Select the next option in the Picker Column. |
| Swipe Down | Select the previous option in the Picker Column. |
| Double Tap and Slide Up/Down | Adjust the selected option in the Picker Column. Can be used as an alternative to swiping up and down. |

:::caution

The Swipe Up and Swipe Down gestures rely on the correct key events being synthesized as noted on the [`slider` documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/slider_role). [Chromium-based browsers do not synthesize keyboard events correctly](https://issues.chromium.org/issues/40816094), but the "Double Tap and Slide Up/Down" gesture can be used as an alternative until this has been implemented in Chromium-based browsers.

:::

### Keyboard Interactions

Each [Picker Column](./picker-column.mdx) can be navigated using the keyboard when focused.

| Key                  | Description                          |
| -------------------- | ------------------------------------ |
| <kbd>ArrowUp</kbd>   | Scroll to the previous option.       |
| <kbd>ArrowDown</kbd> | Scroll to the next option.           |
| <kbd>PageUp</kbd>    | Scroll up by more than one option.   |
| <kbd>PageDown</kbd>  | Scroll down by more than one option. |
| <kbd>Home</kbd>      | Scroll to the first option.          |
| <kbd>End</kbd>       | Scroll to the last option.           |

## Properties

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

No CSS shadow parts available for this component.

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--fade-background-rgb` | Background of the gradient covering non-selected items in rgb format |
| `--highlight-background` | Background of the picker highlight for the selected item |
| `--highlight-border-radius` | Border radius of the picker highlight for the selected item |

**MD**

| Name | Description |
| --- | --- |
| `--fade-background-rgb` | Background of the gradient covering non-selected items in rgb format |
| `--highlight-background` | Background of the picker highlight for the selected item |
| `--highlight-border-radius` | Border radius of the picker highlight for the selected item |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
