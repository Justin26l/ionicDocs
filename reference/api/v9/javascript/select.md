# ion-select

URL: https://ionicframework.com/docs/api/select

Version: v9

[shadow](/docs/reference/glossary#shadow)

Selects are form controls to select an option, or options, from a set of options. When a user taps the select, a dialog appears with all of the options in a large, easy to select list.

A select should be used with child `<ion-select-option>` elements. If the child option is not given a `value` attribute then its text will be used as the value.

If `value` is set on the `<ion-select>`, the selected option will be chosen based on that value.

## Labels

Labels should be used to describe the select. They can be used visually, and they will also be read out by screen readers when the user is focused on the select. This makes it easy for the user to understand the intent of the select. Select has several ways to assign a label:

Select has several options for supplying a label for the component:

- `label` property: used for plaintext labels
- `label` slot: used for custom HTML labels
- `aria-label`: used to provide a label for screen readers but adds no visible label

### Label Placement

Labels will take up the width of their content by default. Developers can use the `labelPlacement` property to control how the label is placed relative to the control. While the `label` property is used here, `labelPlacement` can also be used with the `label` slot.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select label="Default label" placeholder="Favorite Fruit">
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Fixed label" label-placement="fixed" placeholder="Favorite fruit">
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Stacked label" label-placement="stacked">
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Floating label" label-placement="floating">
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### Label Slot

While plaintext labels should be passed in via the `label` property, if custom HTML is needed, it can be passed through the `label` slot instead.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select placeholder="Select a Fruit">
      <div slot="label">Favorite Fruit <ion-text color="danger">(Required)</ion-text></div>
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### No Visible Label

If no visible label is needed, developers should still supply an `aria-label` so the select is accessible to screen readers.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Favorite Fruit" value="apple">
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

## Single Selection

By default, the select allows the user to select only one option. The alert interface presents users with a radio button styled list of options. The select component's value receives the value of the selected option's value.

Keyboard interactions for single selection are described in the [Keyboard Interactions](#single-selection-1) section below.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="fruit" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

## Multiple Selection

By adding the `multiple` attribute to select, users are able to select multiple options. When multiple options can be selected, the alert, popover, or modal overlay presents users with a checkbox styled list of options. The select component's value receives an array of all of the selected option values.

:::note

The `action-sheet` interface is not supported with multiple selection.

:::

Keyboard interactions for multiple selection are described in the [Keyboard Interactions](#multiple-selection-1) section below.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Fruit" placeholder="Select all fruits that apply" multiple="true">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

## Interfaces

By default, select uses [ion-alert](./alert.mdx) to open up the overlay of options in an alert. The interface can be changed to use [ion-action-sheet](./action-sheet.mdx), [ion-popover](./popover.mdx), or [ion-modal](./modal.mdx) by passing `action-sheet`, `popover`, or `modal`, respectively, to the `interface` property. Read on to the other sections for the limitations of the different interfaces.

### Alert

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="fruit" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### Action Sheet

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Fruit" interface="action-sheet" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### Popover

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Fruit" interface="popover" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### Modal

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Fruit" interface="modal" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

## Responding to Interaction

The main ways of handling user interaction with the select are the `ionChange`, `ionDismiss`, and `ionCancel` events. Refer to [Events](#events) for more details on these and other events that select fires.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Fruit" placeholder="Select fruit">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>

<script>
  const select = document.querySelector('ion-select');

  select.addEventListener('ionChange', (e) => {
    console.log(`ionChange fired with value: ${e.detail.value}`);
  });

  select.addEventListener('ionCancel', () => {
    console.log('ionCancel fired');
  });

  select.addEventListener('ionDismiss', () => {
    console.log('ionDismiss fired');
  });
</script>
```

## Object Value References

When using objects for select values, it is possible for the identities of these objects to change if they are coming from a server or database, while the selected value's identity remains the same. For example, this can occur when an existing record with the desired object value is loaded into the select, but the newly retrieved select options now have different identities. This will result in the select appearing to have no value at all, even though the original selection in still intact.

By default, the select uses strict equality (`===`) to determine if an option is selected. This can be overridden by providing a property name or a function to the `compareWith` property.

### Using compareWith

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Food" placeholder="Select food"></ion-select>
  </ion-item>
</ion-list>

<script>
  const foods = [
    {
      id: 1,
      name: 'Apples',
      type: 'fruit',
    },
    {
      id: 2,
      name: 'Carrots',
      type: 'vegetable',
    },
    {
      id: 3,
      name: 'Cupcakes',
      type: 'dessert',
    },
  ];

  const compareWithFn = (o1, o2) => {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  };

  const selectEl = document.querySelector('ion-select');
  selectEl.compareWith = compareWithFn;

  foods.forEach((option, i) => {
    const selectOption = document.createElement('ion-select-option');
    selectOption.value = option;
    selectOption.textContent = option.name;
    selectEl.appendChild(selectOption);
  });

  const valueLabel = document.querySelector('ion-text');
  selectEl.addEventListener('ionChange', () => {
    console.log('Current value:', JSON.stringify(selectEl.value));
  });
</script>
```

### Object Values and Multiple Selection

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select aria-label="Food" placeholder="Select food" multiple="true"></ion-select>
  </ion-item>
</ion-list>

<script>
  const foods = [
    {
      id: 1,
      name: 'Apples',
      type: 'fruit',
    },
    {
      id: 2,
      name: 'Carrots',
      type: 'vegetable',
    },
    {
      id: 3,
      name: 'Cupcakes',
      type: 'dessert',
    },
  ];

  const compareWithFn = (o1, o2) => {
    if (!o1 || !o2) {
      return o1 === o2;
    }

    if (Array.isArray(o2)) {
      return o2.some((o) => o.id === o1.id);
    }

    return o1.id === o2.id;
  };

  const selectEl = document.querySelector('ion-select');
  selectEl.compareWith = compareWithFn;

  foods.forEach((option, i) => {
    const selectOption = document.createElement('ion-select-option');
    selectOption.value = option;
    selectOption.textContent = option.name;
    selectEl.appendChild(selectOption);
  });

  selectEl.addEventListener('ionChange', () => {
    console.log('Current value:', JSON.stringify(selectEl.value));
  });
</script>
```

## Justification

Developers can use the `justify` property to control how the label and control are packed on a line.

**JavaScript**

```html
<ion-item>
  <ion-select justify="start" label="Start" placeholder="Favorite fruit">
    <ion-select-option value="apple">Apple</ion-select-option>
    <ion-select-option value="banana">Banana</ion-select-option>
    <ion-select-option value="orange">Orange</ion-select-option>
  </ion-select>
</ion-item>
<ion-item>
  <ion-select justify="end" label="End" placeholder="Favorite fruit">
    <ion-select-option value="apple">Apple</ion-select-option>
    <ion-select-option value="banana">Banana</ion-select-option>
    <ion-select-option value="orange">Orange</ion-select-option>
  </ion-select>
</ion-item>
<ion-item>
  <ion-select justify="space-between" label="Space Between" placeholder="Favorite fruit">
    <ion-select-option value="apple">Apple</ion-select-option>
    <ion-select-option value="banana">Banana</ion-select-option>
    <ion-select-option value="orange">Orange</ion-select-option>
  </ion-select>
</ion-item>
```

## Filled Selects

Material Design offers filled styles for a select. The `fill` property on the select can be set to either `"solid"` or `"outline"`.

Filled selects can be used on iOS by setting the select's `mode` to `md`.

:::warning

Selects that use `fill` should not be used in an `ion-item` due to styling conflicts between the components.

:::

**JavaScript**

```html
<ion-select label="Solid select" label-placement="floating" fill="solid">
  <ion-select-option value="apple">Apple</ion-select-option>
  <ion-select-option value="banana">Banana</ion-select-option>
  <ion-select-option value="orange">Orange</ion-select-option>
</ion-select>

<br />

<ion-select label="Outline select" label-placement="floating" fill="outline">
  <ion-select-option value="apple">Apple</ion-select-option>
  <ion-select-option value="banana">Banana</ion-select-option>
  <ion-select-option value="orange">Orange</ion-select-option>
</ion-select>
```

## Select Buttons

The alert supports two buttons: `Cancel` and `OK`. Each button's text can be customized using the `cancelText` and `okText` properties.

The `action-sheet` and `popover` interfaces do not have an `OK` button, clicking on any of the options will automatically close the overlay and select that value. The `popover` interface does not have a `Cancel` button, clicking on the backdrop will close the overlay.

The `modal` interface has a single `Close` button in the header. This button is only responsible for dismissing the modal. Any selections made will persist after clicking this button or if the modal is dismissed using an alternative method.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select label="Alert Interface" placeholder="Select fruit" ok-text="Choose Fruit" cancel-text="Cancel Choice">
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
  <ion-item>
    <ion-select
      label="Action Sheet Interface"
      interface="action-sheet"
      placeholder="Select fruit"
      cancel-text="Cancel Choice"
    >
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

## Interface Options

Since select uses the alert, action sheet, popover, and modal interfaces, options can be passed to these components through the `interfaceOptions` property. This can be used to pass a custom header, subheader, css class, and more.

Refer to the [ion-alert docs](./alert.mdx), [ion-action-sheet docs](./action-sheet.mdx), [ion-popover docs](./popover.mdx), and [ion-modal docs](./modal.mdx) for the properties that each interface accepts.

Note: `interfaceOptions` will not override `inputs` or `buttons` with the `alert` interface.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select label="Alert" id="customAlertSelect" interface="alert" placeholder="Select One">
      <ion-select-option value="bacon">Bacon</ion-select-option>
      <ion-select-option value="onions">Onions</ion-select-option>
      <ion-select-option value="pepperoni">Pepperoni</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Popover" id="customPopoverSelect" interface="popover" placeholder="Select One">
      <ion-select-option value="brown">Brown</ion-select-option>
      <ion-select-option value="blonde">Blonde</ion-select-option>
      <ion-select-option value="red">Red</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Action Sheet" id="customActionSheetSelect" interface="action-sheet" placeholder="Select One">
      <ion-select-option value="red">Red</ion-select-option>
      <ion-select-option value="green">Green</ion-select-option>
      <ion-select-option value="blue">Blue</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-select label="Modal" id="customModalSelect" interface="modal" placeholder="Select One">
      <ion-select-option value="reese's">Reese's</ion-select-option>
      <ion-select-option value="snickers">Snickers</ion-select-option>
      <ion-select-option value="twix">Twix</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>

<script>
  const customAlertSelect = document.getElementById('customAlertSelect');
  const customAlertOptions = {
    header: 'Pizza Toppings',
    subHeader: 'Select your favorite topping',
    message: 'Choose only one',
    translucent: true,
  };
  customAlertSelect.interfaceOptions = customAlertOptions;

  const customPopoverSelect = document.getElementById('customPopoverSelect');
  const customPopoverOptions = {
    header: 'Hair Color',
    subHeader: 'Select your hair color',
    message: 'Only select your dominant hair color',
  };
  customPopoverSelect.interfaceOptions = customPopoverOptions;

  const customActionSheetSelect = document.getElementById('customActionSheetSelect');
  const customActionSheetOptions = {
    header: 'Colors',
    subHeader: 'Select your favorite color',
  };
  customActionSheetSelect.interfaceOptions = customActionSheetOptions;

  const customModalSelect = document.getElementById('customModalSelect');
  const customModalOptions = {
    header: 'Favorite Candy',
    breakpoints: [0, 0.5],
    initialBreakpoint: 0.5,
  };
  customModalSelect.interfaceOptions = customModalOptions;
</script>
```

## Start and End Slots

The `start` and `end` slots can be used to place icons, buttons, or prefix/suffix text on either side of the select. If the slot content is clicked, the select will not open.

:::note

In most cases, [Icon](./icon.mdx) components placed in these slots should have `aria-hidden="true"`. Refer to the [Icon accessibility docs](./icon.mdx#accessibility) for more information.

If slot content is meant to be interacted with, it should be wrapped in an interactive element such as a [Button](./button.mdx). This ensures that the content can be tabbed to.

:::

**JavaScript · `index.html`**

```html
<ion-list>
  <ion-item>
    <ion-select label-placement="stacked" label="Favorite fruit" value="apple">
      <ion-icon slot="start" name="leaf" aria-hidden="true"></ion-icon>
      <ion-select-option value="apple">Apple</ion-select-option>
      <ion-select-option value="banana">Banana</ion-select-option>
      <ion-select-option value="orange">Orange</ion-select-option>
      <ion-button fill="clear" slot="end" aria-label="Show/hide password">
        <ion-icon slot="icon-only" name="eye" aria-hidden="true"></ion-icon>
      </ion-button>
    </ion-select>
  </ion-item>
</ion-list>
```

**JavaScript · `index.ts`**

```ts
import { defineCustomElements } from '@ionic/core/loader';

import { addIcons } from 'ionicons';
import { eye, leaf } from 'ionicons/icons';

/* Core CSS required for Ionic components to work properly */
import '@ionic/core/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/core/css/normalize.css';
import '@ionic/core/css/structure.css';
import '@ionic/core/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/core/css/padding.css';
import '@ionic/core/css/float-elements.css';
import '@ionic/core/css/text-alignment.css';
import '@ionic/core/css/text-transformation.css';
import '@ionic/core/css/flex-utils.css';
import '@ionic/core/css/display.css';

/**
 * Ionic Dark Palette
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

// import '@ionic/core/css/palettes/dark.always.css';
// import '@ionic/core/css/palettes/dark.class.css';
import '@ionic/core/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

/**
 * On Ionicons 7.2+ these icons
 * get mapped to a kebab-case key.
 * Alternatively, developers can do:
 * addIcons({ 'eye': eye, 'leaf': leaf });
 */
addIcons({ eye, leaf });

defineCustomElements();
```

## Rich Content Options

:::important

Rich content in select options is disabled by default. Set [`innerHTMLTemplatesEnabled`](../developing/config.mdx#ionicconfig) to `true` in your [global Ionic config](../developing/config.mdx#global-config). Markup inside options is treated as plain text when it is disabled. Refer to [Security](../techniques/security.mdx) for sanitization guidance when enabling custom HTML.

:::

In addition to single text labels, [Select Options](./select-option.mdx) can include HTML rich content in the select interface. Elements added inside of an option without a named slot will go into the default slot. The `start` and `end` slots will place elements on either side of the default slot. The `description` attribute can be used for additional supporting text displayed under the label.

This is separate from [Start and End Slots](#start-and-end-slots) on `ion-select`, which decorate the closed field. The rich content options display in the interface after opening the select.

When an option is selected, the closed field shows the option's text content as plain text only. HTML markup is stripped, and the `start` and `end` slots and the `description` attribute are not included in the selected display.

**JavaScript · `index.html`**

```html
<script>
  /**
   * `innerHTMLTemplatesEnabled` must be enabled for rich-content
   * select options to render correctly.
   */
  window.Ionic = {
    config: {
      innerHTMLTemplatesEnabled: true,
    },
  };
</script>

<ion-list>
  <!-- Dynamically created Select components will be added here -->
</ion-list>

<style>
  /* -----------------------------------------------------*/
  /* These styles are for demonstration purposes only.    */
  /* They are not required for the rich options to work.  */
  /* -----------------------------------------------------*/

  /**
  * All Interfaces
  * ------------------------------------------------
  * Override the flex styles so that the title and
  * subtitle stack vertically.
  */
  .select-option-content div.alert-radio-label-text,
  .select-option-content span.action-sheet-button-label-text,
  .select-option-content div.select-option-label-text {
    flex-direction: column;
    align-items: start;
    gap: 5px;
  }

  /* Action Sheet Interface */
  ion-action-sheet .select-option-description {
    text-align: start;
  }

  /* Alert Interface */
  ion-alert.select-alert {
    --min-width: 350px;
  }

  /* Modal, Popover Interfaces */
  ion-popover.select-popover ion-list ion-radio.in-item::part(label),
  ion-modal.select-modal ion-list ion-radio.in-item::part(label) {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  /* Custom Select Option Title */
  .select-option-content .option-title {
    font-size: 1rem;
    font-weight: 600;
  }

  /* Custom Select Option Subtitle */
  .select-option-content .option-subtitle {
    font-size: 0.8125rem;
    font-weight: 500;
  }
</style>

<script>
  /* Helper function to format the interface label */
  const formatInterfaceLabel = (selectInterface) => {
    return selectInterface
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  /* Dynamically create the different Select components */
  const selectInterfaces = ['alert', 'action-sheet', 'modal', 'popover'];

  selectInterfaces.forEach((selectInterface) => {
    const list = document.querySelector('ion-list');
    const item = document.createElement('ion-item');
    const select = document.createElement('ion-select');
    select.label = formatInterfaceLabel(selectInterface);
    select.placeholder = 'Select one';
    select.interface = selectInterface;

    const optionsHTML = `
      <ion-select-option value="airplane" description="Carry-on · Window seat">
        <ion-icon slot="start" size="large" aria-hidden="true" name="airplane"></ion-icon>
        <span class="option-title">Flight</span>
        <span class="option-subtitle">2h 15m · Nonstop</span>
        <ion-badge slot="end" color="tertiary">$279</ion-badge>
      </ion-select-option>
      <ion-select-option value="bus" description="Bike rack · Wi-Fi">
        <ion-icon slot="start" size="large" aria-hidden="true" name="bus"></ion-icon>
        <span class="option-title">Bus</span>
        <span class="option-subtitle">6h 40m · 1 transfer</span>
        <ion-badge slot="end" color="tertiary">$39</ion-badge>
      </ion-select-option>
      <ion-select-option value="car" description="Unlimited miles · GPS">
        <ion-icon slot="start" size="large" aria-hidden="true" name="car"></ion-icon>
        <span class="option-title">Rental Car</span>
        <span class="option-subtitle">5h 10m · Flexible route</span>
        <ion-badge slot="end" color="tertiary">$92</ion-badge>
      </ion-select-option>
      <ion-select-option value="train" description="Reserved seat · Wi-Fi">
        <ion-icon slot="start" size="large" aria-hidden="true" name="train"></ion-icon>
        <span class="option-title">Train</span>
        <span class="option-subtitle">4h 55m · Direct</span>
        <ion-badge slot="end" color="tertiary">$64</ion-badge>
      </ion-select-option>
    `;
    select.innerHTML = optionsHTML;

    /* The interfaceOptions property is for demonstration purposes only. */
    /* It is not required for the rich options to work. */
    select.interfaceOptions = {
      header: 'Travel mode',
    };

    item.appendChild(select);
    list.appendChild(item);
  });
</script>
```

**JavaScript · `index.ts`**

```ts
import { defineCustomElements } from '@ionic/core/loader';

import { addIcons } from 'ionicons';
import { airplane, bus, car, train } from 'ionicons/icons';

/* Core CSS required for Ionic components to work properly */
import '@ionic/core/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/core/css/normalize.css';
import '@ionic/core/css/structure.css';
import '@ionic/core/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/core/css/padding.css';
import '@ionic/core/css/float-elements.css';
import '@ionic/core/css/text-alignment.css';
import '@ionic/core/css/text-transformation.css';
import '@ionic/core/css/flex-utils.css';
import '@ionic/core/css/display.css';

/**
 * Ionic Dark Palette
 * -----------------------------------------------------
 * For more information, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

// import '@ionic/core/css/palettes/dark.always.css';
// import '@ionic/core/css/palettes/dark.class.css';
import '@ionic/core/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

/**
 * On Ionicons 7.2+ these icons
 * get mapped to a kebab-case key.
 * Alternatively, developers can do:
 * addIcons({ 'airplane': airplane, 'bus': bus, 'car': car, 'train', train });
 */
addIcons({ airplane, bus, car, train });

defineCustomElements();
```

## Customization

There are two units that make up the Select component and each need to be styled separately. The `ion-select` element is represented on the view by the selected value(s), or placeholder if there is none, and dropdown icon. The interface, which is defined in the [Interfaces](#interfaces) section above, is the dialog that opens when clicking on the `ion-select`. The interface contains all of the options defined by adding `ion-select-option` elements. The following sections will go over the differences between styling these.

### Styling Select Element

As mentioned, the `ion-select` element consists only of the value(s), or placeholder, and icon that is displayed on the view. To customize this, style using a combination of CSS and any of the [CSS custom properties](#css-custom-properties).

Alternatively, depending on the [browser support](https://caniuse.com/#feat=mdn-css_selectors_part) needed, CSS shadow parts can be used to style the select. Notice that by using `::part`, any CSS property on the element can be targeted.

**JavaScript**

```html
<ion-select aria-label="Fruit" placeholder="Select fruit">
  <ion-select-option value="apples">Apples</ion-select-option>
  <ion-select-option value="oranges">Oranges</ion-select-option>
  <ion-select-option value="bananas">Bananas</ion-select-option>
</ion-select>

<style>
  ion-select {
    --placeholder-color: #971e49;
    --placeholder-opacity: 1;
    width: 100%;
    justify-content: center;
  }

  ion-select::part(placeholder),
  ion-select::part(text) {
    flex: 0 0 auto;
  }

  ion-select::part(placeholder)::first-letter {
    font-size: 24px;
    font-weight: 500;
  }

  ion-select::part(text) {
    color: #545ca7;
  }

  ion-select::part(icon) {
    color: #971e49;
    opacity: 1;
  }
</style>
```

### Styling Select Interface

Customizing the interface dialog should be done by following the styling sections (CSS shadow parts, CSS custom properties, and slots) in that interface's documentation:

- [Alert](./alert.mdx#css-shadow-parts)
- [Action Sheet](./action-sheet.mdx#css-shadow-parts)
- [Popover](./popover.mdx#css-shadow-parts)
- [Modal](./modal.mdx#css-shadow-parts)

However, the Select Option does set a class for easier styling and allows for the ability to pass a class to the overlay option, refer to the [Select Options documentation](./select-option.mdx) for usage examples of customizing options.

### Custom Toggle Icons

The icon that displays next to the select text can be set to any [Ionicon](https://ionic.io/ionicons) using the `toggleIcon` and/or `expandedIcon` properties.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select
      interface="popover"
      toggle-icon="add"
      expanded-icon="remove"
      aria-label="fruit"
      placeholder="Select fruit"
    >
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>
```

### Icon Flip Behavior

By default, when the select is open, the toggle icon will automatically rotate on `md` mode and remain static on `ios` mode. This behavior can be customized using CSS.

The below example also uses a [custom `toggleIcon`](#custom-toggle-icons) to better demonstrate the flip behavior on `ios`, since the default icon is vertically symmetrical.

**JavaScript**

```html
<ion-list>
  <ion-item>
    <ion-select
      class="always-flip"
      toggle-icon="caret-down-sharp"
      interface="popover"
      label="Icon flips on both modes"
      placeholder="Select fruit"
    >
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
  <ion-item>
    <ion-select
      class="never-flip"
      toggle-icon="caret-down-sharp"
      interface="popover"
      label="Icon never flips"
      placeholder="Select fruit"
    >
      <ion-select-option value="apples">Apples</ion-select-option>
      <ion-select-option value="oranges">Oranges</ion-select-option>
      <ion-select-option value="bananas">Bananas</ion-select-option>
    </ion-select>
  </ion-item>
</ion-list>

<style>
  ion-select.always-flip::part(icon) {
    transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  }

  ion-select.always-flip.select-expanded::part(icon) {
    transform: rotate(180deg);
  }

  ion-select.never-flip::part(icon) {
    transform: none;
  }
</style>
```

## Typeahead Component

Typeahead or autocomplete functionality can be built using existing Ionic components. We recommend using an `ion-modal` to make the best use of the available screen space.

**JavaScript**

```html
<ion-content color="light">
  <div class="container">
    <ion-list inset="true">
      <ion-item button="true" detail="false" id="select-fruits">
        <ion-label>Favorite Fruits</ion-label>
        <div slot="end" id="selected-fruits">0 Items</div>
      </ion-item>
    </ion-list>
  </div>
</ion-content>

<ion-modal trigger="select-fruits">
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button onclick="cancelChanges()">Cancel</ion-button>
      </ion-buttons>
      <ion-title>Favorite Fruits</ion-title>
      <ion-buttons slot="end">
        <ion-button onclick="confirmChanges()">Done</ion-button>
      </ion-buttons>
    </ion-toolbar>
    <ion-toolbar>
      <ion-searchbar></ion-searchbar>
    </ion-toolbar>
  </ion-header>
  <ion-content color="light" class="ion-padding">
    <ion-list id="modal-list" inset="true"> </ion-list>
  </ion-content>
</ion-modal>

<script>
  const list = document.querySelector('ion-list#modal-list');
  const modal = document.querySelector('ion-modal');
  const searchbar = document.querySelector('ion-searchbar');
  const selectedFruitsText = document.querySelector('#selected-fruits');
  const fruits = [
    { text: 'Apple', value: 'apple' },
    { text: 'Apricot', value: 'apricot' },
    { text: 'Banana', value: 'banana' },
    { text: 'Blackberry', value: 'blackberry' },
    { text: 'Blueberry', value: 'blueberry' },
    { text: 'Cherry', value: 'cherry' },
    { text: 'Cranberry', value: 'cranberry' },
    { text: 'Grape', value: 'grape' },
    { text: 'Grapefruit', value: 'grapefruit' },
    { text: 'Guava', value: 'guava' },
    { text: 'Jackfruit', value: 'jackfruit' },
    { text: 'Lime', value: 'lime' },
    { text: 'Mango', value: 'mango' },
    { text: 'Nectarine', value: 'nectarine' },
    { text: 'Orange', value: 'orange' },
    { text: 'Papaya', value: 'papaya' },
    { text: 'Passionfruit', value: 'passionfruit' },
    { text: 'Peach', value: 'peach' },
    { text: 'Pear', value: 'pear' },
    { text: 'Plantain', value: 'plantain' },
    { text: 'Plum', value: 'plum' },
    { text: 'Pineapple', value: 'pineapple' },
    { text: 'Pomegranate', value: 'pomegranate' },
    { text: 'Raspberry', value: 'raspberry' },
    { text: 'Strawberry', value: 'strawberry' },
  ];

  /**
   * This is the confirmed
   * list of selected fruits. It
   * is only updated once the "Done"
   * button is pressed in the modal.
   */
  var selectedFruits = [];

  /**
   * This is the working list of
   * selected fruits. It tracks any
   * uncommitted changes that the user
   * makes in the modal. If the user pressed
   * the "Cancel" button then this is
   * reset to the value of the confirmed
   * selected fruits.
   */
  var workingSelectedFruits = [];

  /**
   * Filter the list of fruits base
   * on the search query. If no query
   * is provided then the entire list
   * will be returned.
   */
  function filterList(searchQuery = undefined) {
    if (searchQuery === undefined) return fruits;

    const normalizedQuery = searchQuery.toLowerCase();

    return fruits.filter((fruit) => fruit.text.toLowerCase().includes(normalizedQuery));
  }

  /**
   * Render a filtered list of fruits
   * inside of the modal based on the
   * search query.
   */
  function renderList(searchQuery = undefined) {
    const data = filterList(searchQuery);
    let template = '';

    data.forEach((item, index) => {
      const checked = workingSelectedFruits.includes(item.value);
      template += `
        <ion-item>
          <ion-checkbox value="${item.value}" checked="${checked}">${item.text}</ion-checkbox>
        </ion-item>
      `;
    });

    list.innerHTML = template;
  }

  /**
   * Formats the selected fruits in
   * an easier to read way. If only
   * 1 fruit is selected, then the
   * fruit name will be rendered.
   * Otherwise the number of fruits
   * selected will be rendered.
   */
  function formatData(data) {
    if (data.length === 1) {
      const fruit = fruits.find((fruit) => fruit.value === data[0]);
      return fruit.text;
    }

    return `${data.length} items`;
  }

  /**
   * Reset any working changes
   * and dismiss the modal.
   */
  function cancelChanges() {
    workingSelectedFruits = [...selectedFruits];
    modal.dismiss(undefined, 'cancel');
  }

  /**
   * Return the selected
   * fruits to the parent page.
   */
  function confirmChanges() {
    selectedFruits = [...workingSelectedFruits];
    modal.dismiss(selectedFruits);
  }

  // Listen for all ionChange events from the checkbox
  modal.addEventListener('ionChange', (event) => {
    if (event.target.tagName !== 'ION-CHECKBOX') {
      return;
    }

    const { checked, value } = event.detail;

    if (checked) {
      workingSelectedFruits = [...workingSelectedFruits, value];
    } else {
      workingSelectedFruits = workingSelectedFruits.filter((fruit) => fruit !== value);
    }
  });

  /**
   * As users type into the searchbar
   * we need to update the view with
   * the filtered list.
   */
  searchbar.addEventListener('ionInput', (event) => {
    renderList(event.target.value);
  });

  /**
   * When the modal is about to dismiss
   * update the parent page with the
   * selected fruits.
   */
  modal.addEventListener('ionModalWillDismiss', (event) => {
    const { data } = event.detail;

    if (data === undefined) return;

    const selectedText = formatData(data);

    selectedFruitsText.innerText = selectedText;
  });

  /**
   * When the modal has completed we need to
   * reset the filtered state of the list.
   */
  modal.addEventListener('ionModalDidDismiss', (event) => {
    searchbar.value = undefined;
    renderList();
  });

  renderList();
</script>
```

## Helper & Error Text

Helper and error text can be used inside of a select with the `helperText` and `errorText` property. The error text will not be displayed unless the `ion-invalid` and `ion-touched` classes are added to the `ion-select`. This ensures errors are not shown before the user has a chance to enter data.

In Angular, this is done automatically through form validation. In JavaScript, React and Vue, the class needs to be manually added based on your own validation.

**JavaScript**

```html
<form id="my-form">
  <ion-select
    label="Favorite fruit"
    placeholder="Select fruit"
    helper-text="Select your favorite fruit"
    error-text="This field is required"
  >
    <ion-select-option value="apple">Apple</ion-select-option>
    <ion-select-option value="banana">Banana</ion-select-option>
    <ion-select-option value="orange">Orange</ion-select-option>
  </ion-select>

  <br />

  <ion-button type="submit" size="small">Submit</ion-button>
</form>

<script>
  const form = document.getElementById('my-form');
  const favFruit = form.querySelector('ion-select');

  form.addEventListener('submit', (event) => submit(event));
  favFruit.addEventListener('ionChange', (event) => validateSelect(event));
  favFruit.addEventListener('ionBlur', () => onIonBlur({ detail: { value: favFruit.value } }));

  const validateSelect = (event) => {
    if (!event.detail.value) {
      favFruit.classList.add('ion-invalid');
      favFruit.classList.remove('ion-valid');
    } else {
      favFruit.classList.remove('ion-invalid');
      favFruit.classList.add('ion-valid');
    }
  };

  const markTouched = () => {
    favFruit.classList.add('ion-touched');
  };

  const onIonBlur = (event) => {
    markTouched();
    validateSelect(event);
  };

  const submit = (event) => {
    event.preventDefault();

    markTouched();
    validateSelect({ detail: { value: favFruit.value } });
  };
</script>
```

## Interfaces

### SelectChangeEventDetail

```typescript
interface SelectChangeEventDetail<T = any> {
  value: T;
}
```

### SelectCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface SelectCustomEvent<T = any> extends CustomEvent {
  detail: SelectChangeEventDetail<T>;
  target: HTMLIonSelectElement;
}
```

## Accessibility

### Keyboard Interactions

Ionic's keyboard interactions follow the implementation patterns of the web instead of the native iOS select for a consistent experience across all platforms.

These keyboard interactions apply to all `ion-select` elements when the following conditions are met:

- The select is closed.
- The select is focused.
- The select is not disabled.

| Key | Description |
| --- | --- |
| <kbd>Enter</kbd> | Opens the overlay and focuses on the first selected option. If there is no selected option, then it focuses on the first option. |
| <kbd>Space</kbd> | Opens the overlay and focuses on the first selected option. If there is no selected option, then it focuses on the first option. |

#### Single Selection

Single selection keyboard interaction follows the [ARIA implementation patterns of a radio](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).

These keyboard interactions apply to `ion-action-sheet`, `ion-alert`, `ion-popover`, and `ion-modal` elements when the overlay is presented and focused.

| Key | Description |
| --- | --- |
| <kbd>ArrowDown</kbd> | Focuses and selects the next option in the list. If there is no next option, selection will cycle to the first option. |
| <kbd>ArrowLeft</kbd> | Focuses and selects the previous option in the list. If there is no previous option, selection will cycle to the last option. |
| <kbd>ArrowRight</kbd> | Focuses and selects the next option in the list. If there is no next option, selection will cycle to the first option. |
| <kbd>ArrowUp</kbd> | Focuses and selects the previous option in the list. If there is no previous option, selection will cycle to the last option. |
| <kbd>Enter</kbd> | If an option is focused, it will select the option. Overlays **without** an 'OK' button will commit the value immediately, dismiss the overlay and return focus to the `ion-select` element.<br /><br/>If the 'OK' button is focused, it will save the user's selection, dismiss the overlay and return focus to the `ion-select` element. |
| <kbd>Escape</kbd> | Closes the overlay without changing the submitted option. Returns the focus back to the `ion-select` element. |
| <kbd>Space</kbd> | If the focused radio button is not checked, unchecks the currently checked radio button and checks the focused radio button. Otherwise, does nothing. If the overlay does not have an 'OK' button, the value will be committed immediately and the overlay will dismiss. |
| <kbd>Tab</kbd> | Moves focus to the next focusable element (cancel button, 'OK' button, or either the selection or the first option) on the overlay. If the next focusable element is an option, then it will focus on the selected option, otherwise it will focus the first option. |

#### Multiple Selection

Multiple selection keyboard interaction follows the [ARIA implementation patterns of a checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/).

These keyboard interactions apply to `ion-alert`, `ion-popover`, and `ion-modal` elements when the overlay is presented and multiple selection is enabled.

| Key | Description |
| --- | --- |
| <kbd>Enter</kbd> | When the 'OK' button is focused, it will save the user's selection, dismiss the overlay, and return focus to the `ion-select` element. |
| <kbd>Escape</kbd> | Closes the overlay without changing the submitted option(s). Returns the focus back to the `ion-select` element. |
| <kbd>Space</kbd> | Selects or deselects the currently focused option. This does not deselect the other selected options. If the overlay does not have an 'OK' button, the value will be committed immediately. |
| <kbd>Tab</kbd> | Move focus to the next focusable element (cancel button, 'OK' button, or any of the options) on the overlay. If the next focusable element is the options list, then it should iterate through each option. |

## Properties

### cancelText

| | |
| --- | --- |
| **Description** | The text to display on the cancel button. |
| **Attribute** | `cancel-text` |
| **Type** | `string` |
| **Default** | `'Cancel'` |

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics).<br /><br />This property is only available when using the modern select syntax. |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### compareWith

| | |
| --- | --- |
| **Description** | This property allows developers to specify a custom function or property name for comparing objects when determining the selected option in the ion-select. When not specified, the default behavior will use strict equality (===) for comparison. |
| **Attribute** | `compare-with` |
| **Type** | `((currentValue: any, compareValue: any) => boolean) ｜ null ｜ string ｜ undefined` |
| **Default** | `undefined` |

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the select. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### errorText

| | |
| --- | --- |
| **Description** | Text that is placed under the select and displayed when an error is detected. |
| **Attribute** | `error-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### expandedIcon

| | |
| --- | --- |
| **Description** | The toggle icon to show when the select is open. If defined, the icon rotation behavior in `md` mode will be disabled. If undefined, `toggleIcon` will be used for when the select is both open and closed. |
| **Attribute** | `expanded-icon` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### fill

| | |
| --- | --- |
| **Description** | The fill for the item. If `"solid"` the item will have a background. If `"outline"` the item will be transparent with a border. Only available in `md` mode. |
| **Attribute** | `fill` |
| **Type** | `"outline" ｜ "solid" ｜ undefined` |
| **Default** | `undefined` |

### helperText

| | |
| --- | --- |
| **Description** | Text that is placed under the select and displayed when no error is detected. |
| **Attribute** | `helper-text` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### interface

| | |
| --- | --- |
| **Description** | The interface the select should use: `action-sheet`, `popover`, `alert`, or `modal`. |
| **Attribute** | `interface` |
| **Type** | `"action-sheet" ｜ "alert" ｜ "modal" ｜ "popover"` |
| **Default** | `'alert'` |

### interfaceOptions

| | |
| --- | --- |
| **Description** | Any additional options that the `alert`, `action-sheet` or `popover` interface can take. See the [ion-alert docs](./alert), the [ion-action-sheet docs](./action-sheet), the [ion-popover docs](./popover), and the [ion-modal docs](./modal) for the create options for each interface.<br /><br />Note: `interfaceOptions` will not override `inputs` or `buttons` with the `alert` interface. |
| **Attribute** | `interface-options` |
| **Type** | `any` |
| **Default** | `{}` |

### justify

| | |
| --- | --- |
| **Description** | How to pack the label and select within a line. `justify` does not apply when the label and select are on different lines when `labelPlacement` is set to `"floating"` or `"stacked"`. `"start"`: The label and select will appear on the left in LTR and on the right in RTL. `"end"`: The label and select will appear on the right in LTR and on the left in RTL. `"space-between"`: The label and select will appear on opposite ends of the line with space between the two elements. |
| **Attribute** | `justify` |
| **Type** | `"end" ｜ "space-between" ｜ "start" ｜ undefined` |
| **Default** | `undefined` |

### label

| | |
| --- | --- |
| **Description** | The visible label associated with the select.<br /><br />Use this if you need to render a plaintext label.<br /><br />The `label` property will take priority over the `label` slot if both are used. |
| **Attribute** | `label` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### labelPlacement

| | |
| --- | --- |
| **Description** | Where to place the label relative to the select. `"start"`: The label will appear to the left of the select in LTR and to the right in RTL. `"end"`: The label will appear to the right of the select in LTR and to the left in RTL. `"floating"`: The label will appear smaller and above the select when the select is focused or it has a value. Otherwise it will appear on top of the select. `"stacked"`: The label will appear smaller and above the select regardless even when the select is blurred or has no value. `"fixed"`: The label has the same behavior as `"start"` except it also has a fixed width. Long text will be truncated with ellipses ("..."). When using `"floating"` or `"stacked"` we recommend initializing the select with either a `value` or a `placeholder`. |
| **Attribute** | `label-placement` |
| **Type** | `"end" ｜ "fixed" ｜ "floating" ｜ "stacked" ｜ "start" ｜ undefined` |
| **Default** | `'start'` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### multiple

| | |
| --- | --- |
| **Description** | If `true`, the select can accept multiple values. |
| **Attribute** | `multiple` |
| **Type** | `boolean` |
| **Default** | `false` |

### name

| | |
| --- | --- |
| **Description** | The name of the control, which is submitted with the form data. |
| **Attribute** | `name` |
| **Type** | `string` |
| **Default** | `this.inputId` |

### okText

| | |
| --- | --- |
| **Description** | The text to display on the ok button. |
| **Attribute** | `ok-text` |
| **Type** | `string` |
| **Default** | `'OK'` |

### placeholder

| | |
| --- | --- |
| **Description** | The text to display when the select is empty. |
| **Attribute** | `placeholder` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### required

| | |
| --- | --- |
| **Description** | If true, screen readers will announce it as a required field. This property works only for accessibility purposes, it will not prevent the form from submitting if the value is invalid. |
| **Attribute** | `required` |
| **Type** | `boolean` |
| **Default** | `false` |

### selectedText

| | |
| --- | --- |
| **Description** | The text to display instead of the selected option's value. |
| **Attribute** | `selected-text` |
| **Type** | `null ｜ string ｜ undefined` |
| **Default** | `undefined` |

### shape

| | |
| --- | --- |
| **Description** | The shape of the select. If "round" it will have an increased border radius. |
| **Attribute** | `shape` |
| **Type** | `"round" ｜ undefined` |
| **Default** | `undefined` |

### toggleIcon

| | |
| --- | --- |
| **Description** | The toggle icon to use. Defaults to `chevronExpand` for `ios` mode, or `caretDownSharp` for `md` mode. |
| **Attribute** | `toggle-icon` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### value

| | |
| --- | --- |
| **Description** | The value of the select. |
| **Attribute** | `value` |
| **Type** | `any` |
| **Default** | `undefined` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionBlur`  | Emitted when the select loses focus. | `true` |
| `ionCancel`  | Emitted when the selection is cancelled. | `true` |
| `ionChange`  | Emitted when the value has changed.<br /><br />This event will not emit when programmatically setting the `value` property. | `true` |
| `ionDismiss`  | Emitted when the overlay is dismissed. | `true` |
| `ionFocus`  | Emitted when the select has focus. | `true` |

## Methods

### open

| | |
| --- | --- |
| **Description** | Open the select overlay. The overlay is either an alert, action sheet, or popover, depending on the `interface` property on the `ion-select`. |
| **Signature** | `open(event?: UIEvent) => Promise<any>` |
| **Parameters** | **event**: The user interface event that called the open. |

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `bottom` | The container element for helper text, error text, and counter. |
| `container` | The container for the selected text or placeholder. |
| `control` | The wrapper element containing the label and native select control. When the label is not floating or stacked, this part also contains the dropdown icon. |
| `end` | The wrapper element for the content in the end slot. When the label is floating or stacked, this part also contains the dropdown icon. |
| `error-text` | Supporting text displayed beneath the select when the select is invalid and touched. |
| `helper-text` | Supporting text displayed beneath the select when the select is valid. |
| `icon` | The select icon container. |
| `label` | The label text describing the select. |
| `placeholder` | The text displayed in the select when there is no value. |
| `start` | The wrapper element for the content in the start slot. |
| `supporting-text` | Supporting text displayed beneath the select. |
| `text` | The displayed value of the select. |
| `wrapper` | The clickable label element that wraps the entire form field (label text, slots, selected values or placeholder, and toggle icons). |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the select |
| `--border-color` | Color of the select border |
| `--border-radius` | Radius of the select border. A large radius may display unevenly when using fill="outline"; if needed, use shape="round" instead or increase --padding-start. |
| `--border-style` | Style of the select border |
| `--border-width` | Width of the select border |
| `--highlight-color-focused` | The color of the highlight on the select when focused |
| `--highlight-color-invalid` | The color of the highlight on the select when invalid |
| `--highlight-color-valid` | The color of the highlight on the select when valid |
| `--highlight-height` | The height of the highlight on the select. Only applies to md mode. |
| `--padding-bottom` | Bottom padding of the select |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the select |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the select |
| `--padding-top` | Top padding of the select |
| `--placeholder-color` | Color of the select placeholder text |
| `--placeholder-opacity` | Opacity of the select placeholder text |
| `--ripple-color` | The color of the ripple effect on MD mode. |
| `--select-text-gap` | The gap between elements in the select text. |
| `--select-text-media-border-color` | The border color of media (icons/images) in the select text. |
| `--select-text-media-border-radius` | The border radius of media (icons/images) in the select text. |
| `--select-text-media-border-style` | The border style of media (icons/images) in the select text. |
| `--select-text-media-border-width` | The border width of media (icons/images) in the select text. |
| `--select-text-media-height` | The height of media (icons/images) in the select text. |
| `--select-text-media-width` | The width of media (icons/images) in the select text. |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the select |
| `--border-color` | Color of the select border |
| `--border-radius` | Radius of the select border. A large radius may display unevenly when using fill="outline"; if needed, use shape="round" instead or increase --padding-start. |
| `--border-style` | Style of the select border |
| `--border-width` | Width of the select border |
| `--highlight-color-focused` | The color of the highlight on the select when focused |
| `--highlight-color-invalid` | The color of the highlight on the select when invalid |
| `--highlight-color-valid` | The color of the highlight on the select when valid |
| `--highlight-height` | The height of the highlight on the select. Only applies to md mode. |
| `--padding-bottom` | Bottom padding of the select |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the select |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the select |
| `--padding-top` | Top padding of the select |
| `--placeholder-color` | Color of the select placeholder text |
| `--placeholder-opacity` | Opacity of the select placeholder text |
| `--ripple-color` | The color of the ripple effect on MD mode. |
| `--select-text-gap` | The gap between elements in the select text. |
| `--select-text-media-border-color` | The border color of media (icons/images) in the select text. |
| `--select-text-media-border-radius` | The border radius of media (icons/images) in the select text. |
| `--select-text-media-border-style` | The border style of media (icons/images) in the select text. |
| `--select-text-media-border-width` | The border width of media (icons/images) in the select text. |
| `--select-text-media-height` | The height of media (icons/images) in the select text. |
| `--select-text-media-width` | The width of media (icons/images) in the select text. |

## Slots

| Name | Description |
| --- | --- |
| `end` | Content to display at the trailing edge of the select. |
| `label` | The label text to associate with the select. Use the `labelPlacement` property to control where the label is placed relative to the select. Use this if you need to render a label with custom HTML. |
| `start` | Content to display at the leading edge of the select. |
