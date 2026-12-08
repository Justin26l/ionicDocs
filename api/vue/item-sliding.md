# ion-item-sliding

URL: https://ionicframework.com/docs/api/item-sliding

Version: v8

A sliding item contains an item that can be dragged to reveal option buttons. It requires an [item](./item.mdx) component as a child. All options to reveal should be placed in the [item options](./item-options.mdx) element.

## Basic Usage

Sliding item options are placed on the `"end"` side of the item by default. This means that options are revealed when the item is swiped from end to start, i.e. from right to left in LTR, but from left to right in RTL. To place them on the opposite side, so that they are revealed when swiping in the opposite direction, set the side attribute to `"start"` on the [item options](./item-options.mdx) element. Up to two item options can be used at the same time in order to reveal two different sets of options depending on the swiping direction.

**Vue**

```html
<template>
  <ion-list>
    <ion-item-sliding>
      <ion-item>
        <ion-label>Sliding Item with End Options</ion-label>
      </ion-item>

      <ion-item-options>
        <ion-item-option>Favorite</ion-item-option>
        <ion-item-option color="danger">Delete</ion-item-option>
      </ion-item-options>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">Archive</ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label>Sliding Item with Start Options</ion-label>
      </ion-item>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">Archive</ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label>Sliding Item with Options on Both Sides</ion-label>
      </ion-item>

      <ion-item-options side="end">
        <ion-item-option>Favorite</ion-item-option>
        <ion-item-option color="danger">Delete</ion-item-option>
      </ion-item-options>
    </ion-item-sliding>
  </ion-list>
</template>

<script setup lang="ts">
  import { IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList } from '@ionic/vue';
</script>
```

## Icon Options

When an icon is placed alongside text in the [item option](./item-option.mdx), it will display the icon on top of the text by default. The slot on the icon can be changed to any of the available [item option slots](./item-option.mdx#slots) to change its position.

**Vue**

```html
<template>
  <ion-list>
    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">
          <ion-icon slot="icon-only" :icon="archive"></ion-icon>
        </ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label>Sliding Item with Icons Only</ion-label>
      </ion-item>

      <ion-item-options side="end">
        <ion-item-option>
          <ion-icon slot="icon-only" :icon="heart"></ion-icon>
        </ion-item-option>
        <ion-item-option color="danger">
          <ion-icon slot="icon-only" :icon="trash"></ion-icon>
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">
          <ion-icon slot="start" :icon="archive"></ion-icon>
          Archive
        </ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label> Sliding Item with Start Icons </ion-label>
      </ion-item>

      <ion-item-options side="end">
        <ion-item-option>
          <ion-icon slot="start" :icon="heart"></ion-icon>
          Favorite
        </ion-item-option>
        <ion-item-option color="danger">
          <ion-icon slot="start" :icon="trash"></ion-icon>
          Delete
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">
          <ion-icon slot="end" :icon="archive"></ion-icon>
          Archive
        </ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label> Sliding Item with End Icons </ion-label>
      </ion-item>

      <ion-item-options>
        <ion-item-option>
          <ion-icon slot="end" :icon="heart"></ion-icon>
          Favorite
        </ion-item-option>
        <ion-item-option color="danger">
          <ion-icon slot="end" :icon="trash"></ion-icon>
          Delete
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">
          <ion-icon slot="top" :icon="archive"></ion-icon>
          Archive
        </ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label> Sliding Item with Top Icons </ion-label>
      </ion-item>

      <ion-item-options>
        <ion-item-option>
          <ion-icon slot="top" :icon="heart"></ion-icon>
          Favorite
        </ion-item-option>
        <ion-item-option color="danger">
          <ion-icon slot="top" :icon="trash"></ion-icon>
          Delete
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>

    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success">
          <ion-icon slot="bottom" :icon="archive"></ion-icon>
          Archive
        </ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label> Sliding Item with Bottom Icons </ion-label>
      </ion-item>

      <ion-item-options>
        <ion-item-option>
          <ion-icon slot="bottom" :icon="heart"></ion-icon>
          Favorite
        </ion-item-option>
        <ion-item-option color="danger">
          <ion-icon slot="bottom" :icon="trash"></ion-icon>
          Delete
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>
  </ion-list>
</template>

<script setup lang="ts">
  import { IonIcon, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList } from '@ionic/vue';
  import { archive, heart, trash } from 'ionicons/icons';
</script>
```

## Expandable Options

Options can be expanded to take up the full width of the parent `ion-item` if you swipe past a certain point. This can be combined with the `ionSwipe` event on the [item options](./item-options.mdx) to call a method when the item is fully swiped.

**Vue**

```html
<template>
  <ion-list>
    <ion-item-sliding>
      <ion-item-options side="start">
        <ion-item-option color="success" expandable>Archive</ion-item-option>
      </ion-item-options>

      <ion-item>
        <ion-label>Sliding Item with Expandable Options</ion-label>
      </ion-item>

      <ion-item-options side="end">
        <ion-item-option>Favorite</ion-item-option>
        <ion-item-option color="danger" expandable>Delete</ion-item-option>
      </ion-item-options>
    </ion-item-sliding>
  </ion-list>
</template>

<script setup lang="ts">
  import { IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList } from '@ionic/vue';
</script>
```

## Interfaces

### ItemSlidingCustomEvent

While not required, this interface can be used in place of the `CustomEvent` interface for stronger typing with Ionic events emitted from this component.

```typescript
interface ItemSlidingCustomEvent extends CustomEvent {
  target: HTMLIonItemSlidingElement;
}
```

## Properties

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the sliding item. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

## Events

| Name | Description | Bubbles |
| --- | --- | --- |
| `ionDrag`  | Emitted when the sliding position changes. | `true` |

## Methods

### close

| | |
| --- | --- |
| **Description** | Close the sliding item. Items can also be closed from the [List](./list). |
| **Signature** | `close() => Promise<void>` |

### closeOpened

| | |
| --- | --- |
| **Description** | Close all of the sliding items in the list. Items can also be closed from the [List](./list). |
| **Signature** | `closeOpened() => Promise<boolean>` |

### getOpenAmount

| | |
| --- | --- |
| **Description** | Get the amount the item is open in pixels. |
| **Signature** | `getOpenAmount() => Promise<number>` |

### getSlidingRatio

| | |
| --- | --- |
| **Description** | Get the ratio of the open amount of the item compared to the width of the options. If the number returned is positive, then the options on the right side are open. If the number returned is negative, then the options on the left side are open. If the absolute value of the number is greater than 1, the item is open more than the width of the options. |
| **Signature** | `getSlidingRatio() => Promise<number>` |

### open

| | |
| --- | --- |
| **Description** | Open the sliding item. |
| **Signature** | `open(side: Side ｜ undefined) => Promise<void>` |
| **Parameters** | **side**: The side of the options to open. If a side is not provided, it will open the first set of options it finds within the item. |

## CSS Shadow Parts

No CSS shadow parts available for this component.

## CSS Custom Properties

No CSS custom properties available for this component.

## Slots

No slots available for this component.
