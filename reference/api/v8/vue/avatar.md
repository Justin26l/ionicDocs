# ion-avatar

URL: https://ionicframework.com/docs/api/avatar

Version: v8

[shadow](/docs/reference/glossary#shadow)

Avatars are circular components that usually wrap an image or icon. They can be used to represent a person or an object.

Avatars can be used by themselves or inside of any element. If placed inside of an `ion-chip` or `ion-item`, the avatar will resize to fit the parent component. To position an avatar on the left or right side of an item, set the slot to `start` or `end`, respectively.

## Basic Usage

**Vue**

```html
<template>
  <ion-avatar>
    <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
  </ion-avatar>
</template>

<script setup lang="ts">
  import { IonAvatar } from '@ionic/vue';
</script>
```

## Chip Avatar

**Vue**

```html
<template>
  <ion-chip>
    <ion-avatar>
      <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
    </ion-avatar>
    <ion-label>Chip Avatar</ion-label>
  </ion-chip>
</template>

<script setup lang="ts">
  import { IonAvatar, IonChip, IonLabel } from '@ionic/vue';
</script>
```

## Item Avatar

**Vue**

```html
<template>
  <ion-item>
    <ion-avatar slot="start">
      <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
    </ion-avatar>
    <ion-label>Item Avatar</ion-label>
  </ion-item>
</template>

<script setup lang="ts">
  import { IonAvatar, IonItem, IonLabel } from '@ionic/vue';
</script>
```

## Theming

### CSS Custom Properties

**Vue**

```html
<template>
  <ion-avatar>
    <img alt="Silhouette of a person's head" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
  </ion-avatar>
</template>

<script setup lang="ts">
  import { IonAvatar } from '@ionic/vue';
</script>

<style scoped>
  ion-avatar {
    --border-radius: 4px;
  }
</style>
```

## Properties

No properties available for this component.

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
| `--border-radius` | Border radius of the avatar and inner image |

**MD**

| Name | Description |
| --- | --- |
| `--border-radius` | Border radius of the avatar and inner image |

## Slots

| Name | Description |
| --- | --- |
|  | The default slot |
