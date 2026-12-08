# ion-item

URL: https://ionicframework.com/docs/api/item

Version: v9

[shadow](/docs/reference/glossary#shadow)

Items are elements that can contain text, icons, avatars, images, inputs, and any other native or custom elements. Items should only be used as rows in a [List](./list.mdx) with other items. Items can be swiped, deleted, reordered, edited, and more.

## Basic Usage

Items left align text and wrap when the text is wider than the item. We can modify this behavior using the CSS Utilities provided by Ionic Framework, such as using `.ion-text-nowrap` in the below example. Refer to the [CSS Utilities Documentation](../layout/css-utilities.mdx) for more classes that can be added to an item to transform the text.

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonLabel>Basic Item</IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          Multi-line text that should wrap when it is too long to fit on one line. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel className="ion-text-nowrap">
          Multi-line text that should ellipsis when it is too long to fit on one line. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          <h1>H1 Heading</h1>
          <p>Paragraph</p>
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          <h2>H2 Heading</h2>
          <p>Paragraph</p>
        </IonLabel>
      </IonItem>

      <IonItem>
        <IonLabel>
          <h3>H3 Heading</h3>
          <p>Paragraph</p>
        </IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

## Content Types

While items in a list take many forms, they typically support 5 different content types: supporting visuals, text, metadata, actions, and controls. However, not all of these content types should be used together at the same time. The following guide shows the different content types as well as how to properly utilize them in an application.

### Supporting Visuals

Supporting visuals are decorative icons or other adornments for an item. Common examples of supporting visuals are [Avatars](./avatar.mdx), [Icons](./icon.mdx), and [Thumbnails](./thumbnail.mdx). Since this content is not required to understand the intent of the item, it is typically hidden from screen readers using `aria-hidden="true"`.

If a visual is required to interact with the item, such as an icon button, then the visual is an [action](#actions) not a supporting visual.

<BestPracticeFigure
  text="Supporting visuals should be rendered in a consistent manner. This makes the information in each item easier to parse."
  doText="Align visuals on the same side in a list"
  doNotText="Don't render visuals with different alignments in the same list"
  doImage={
    <img
      alt="A list with several items. Each item has an icon and visible text describing the item. The icon in each item is rendered at the start of the line."
      src={useBaseUrl('img/item/visuals-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="A list with several items. Each item has an icon and visible text describing the item. Some icons are rendered at the start of the line, and some icons are rendered at the end of the line"
      src={useBaseUrl('img/item/visuals-do-not.jpg')}
    />
  }
/>

In the example below, we are creating two lists with supporting visuals. The first list uses icons, and the second list uses avatars. The visuals are decorative, so they all have `aria-hidden="true"`. Additionally, they are presented consistently in the `start` slot.

**React**

```tsx
import React from 'react';
import { IonAvatar, IonItem, IonLabel, IonList, IonIcon } from '@ionic/react';
import { airplane, bluetooth, call, wifi } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonList>
        <IonItem>
          <IonIcon aria-hidden="true" icon={airplane} slot="start"></IonIcon>
          <IonLabel>Airplane Mode</IonLabel>
        </IonItem>
        <IonItem>
          <IonIcon aria-hidden="true" icon={wifi} slot="start"></IonIcon>
          <IonLabel>Wi-Fi</IonLabel>
        </IonItem>
        <IonItem>
          <IonIcon aria-hidden="true" icon={bluetooth} slot="start"></IonIcon>
          <IonLabel>Bluetooth</IonLabel>
        </IonItem>
        <IonItem>
          <IonIcon aria-hidden="true" icon={call} slot="start"></IonIcon>
          <IonLabel>Cellular</IonLabel>
        </IonItem>
      </IonList>

      <IonList>
        <IonItem>
          <IonAvatar aria-hidden="true" slot="start">
            <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
          <IonLabel>Huey</IonLabel>
        </IonItem>
        <IonItem>
          <IonAvatar aria-hidden="true" slot="start">
            <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
          <IonLabel>Dewey</IonLabel>
        </IonItem>
        <IonItem>
          <IonAvatar aria-hidden="true" slot="start">
            <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
          <IonLabel>Louie</IonLabel>
        </IonItem>
        <IonItem>
          <IonAvatar aria-hidden="true" slot="start">
            <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
          <IonLabel>Fooie</IonLabel>
        </IonItem>
      </IonList>
    </>
  );
}
export default Example;
```

### Text

The text content type includes form control labels or other visible text. This text serves to indicate the intent of the item. Try to keep the text short and to the point.

<BestPracticeFigure
  text={
    <>
      If you find that you need a few more sentences to clarify the item's purpose, consider moving the additional
      sentences to a <Link to="/api/note">Note</Link> at the bottom of the list. Adding the item to its own list makes
      it clear which item the text is associated with.
    </>
  }
  doText="Move long text outside of the list"
  doNotText="Don't try to fit long text in an item"
  doImage={
    <img
      alt="A list with an item that contains a checked checkbox indicating the user wants to receive emails. Text describing how often the user will receive emails as well as how to unsubscribe from emails is placed underneath the list."
      src={useBaseUrl('img/item/long-text-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="A list with an item that contains a checked checkbox indicating the user wants to receive emails. Text describing how often the user will receive emails as well as how to unsubscribe from emails is placed as a single paragraph inline with the checkbox, making the text hard to read and increasing the height of the item."
      src={useBaseUrl('img/item/long-text-do-not.jpg')}
    />
  }
/>

In the example below, we are creating a list with different types of text. The "First Name" and "Last Name" labels serve to indicate what to type into the text inputs.

The "Allow Notifications" label on the toggle has additional text underneath it that notes users can disable notifications. Since this text is short, it is placed inside of the item.

Below that list is another list containing a textarea with a [Note](./note.mdx) containing long text underneath. The textarea was placed in its own list to make it apparent that the long text is associated with the textarea and not any other fields.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import {
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonTextarea,
  IonToggle,
  IonToolbar,
  IonTitle,
} from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Example</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent color="light">
        <IonList inset={true}>
          <IonItem>
            <IonInput label="First Name"></IonInput>
          </IonItem>
          <IonItem>
            <IonInput label="Last Name"></IonInput>
          </IonItem>
          <IonItem>
            <IonToggle>
              <IonLabel>Allow Notifications</IonLabel>
              <IonNote color="medium">Unsubscribe at any time</IonNote>
            </IonToggle>
          </IonItem>
        </IonList>

        <IonList inset={true}>
          <IonItem>
            <IonTextarea label="Comments" label-placement="floating" rows={5}></IonTextarea>
          </IonItem>
        </IonList>

        <IonNote color="medium" className="ion-margin-horizontal">
          Your comments will be kept anonymous and will only be used to improve the reliability of our products.
        </IonNote>
      </IonContent>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
ion-note {
  display: block;
}
```

### Metadata

Metadata provides additional context for an item such as status text or counts. Components like [Badge](./badge.mdx) or [Note](./note.mdx) are great ways of showing metadata.

<BestPracticeFigure
  text="Limit the amount of metadata you include to only the most relevant information."
  doText="Add only the most important metadata"
  doNotText="Don't add too much metadata as it can overwhelm or confuse the user."
  doImage={
    <img
      alt="A list that contains several items, each representing a different to-do list. A count of how many tasks in each to-do list is placed at the end of each item."
      src={useBaseUrl('img/item/metadata-relevant-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="A list that contains several items, each representing a different to-do list. Two counts are placed at the end of each item: One count that states the total number of tasks, and another count that states the total number of tasks that are due today."
      src={useBaseUrl('img/item/metadata-relevant-do-not.jpg')}
    />
  }
/>

<BestPracticeFigure
  text="Developers should also consider how important the metadata is. Drawing attention to the metadata may be helpful for the user or it may distract them from the more important information depending on the use case."
  doText="Prioritize the most important content."
  cautionText="Prioritized metadata may distract from other important content."
  doImage={
    <img
      alt="A list that contains several items, each representing a different to-do list. A count of how many tasks in each to-do list is placed at the end of each item."
      src={useBaseUrl('img/item/metadata-relevant-do.jpg')}
    />
  }
  cautionImage={
    <img
      alt="A list that contains several items, each representing a different to-do list. A count of how many tasks in each to-do list is placed at the end of each item. However, the count is highlighted in blue which draws the user's attention away from the name of the to-do list."
      src={useBaseUrl('img/item/metadata-important-caution.jpg')}
    />
  }
/>

In the example below, we are creating two lists with different kinds of metadata. The first list uses [Note](./note.mdx) to show how many tasks are in each to-do list.

The second list mimics the iOS Mail app to show an inbox. This list makes use of custom metadata including an "unread message" indicator in the "start" slot as well as a timestamp and custom detail icon in the "end" slot. The "unread message" indicator is highlighted in blue to draw the user's attention to the unread messages, while the timestamp is more subtle.

**React · `src/main.tsx`**

```tsx
import React from 'react';
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { chevronForward, listCircle } from 'ionicons/icons';

import './main.css';

function Example() {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Example</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent color="light">
        <IonList inset={true}>
          <IonItem button={true}>
            <IonIcon color="danger" slot="start" icon={listCircle} size="large"></IonIcon>
            <IonLabel>General</IonLabel>
            <IonNote slot="end">6</IonNote>
          </IonItem>
          <IonItem button={true}>
            <IonIcon color="tertiary" slot="start" icon={listCircle} size="large"></IonIcon>
            <IonLabel>Shopping</IonLabel>
            <IonNote slot="end">15</IonNote>
          </IonItem>
          <IonItem button={true}>
            <IonIcon color="success" slot="start" icon={listCircle} size="large"></IonIcon>
            <IonLabel>Cleaning</IonLabel>
            <IonNote slot="end">3</IonNote>
          </IonItem>
          <IonItem button={true}>
            <IonIcon color="warning" slot="start" icon={listCircle} size="large"></IonIcon>
            <IonLabel>Reminders</IonLabel>
            <IonNote slot="end">8</IonNote>
          </IonItem>
        </IonList>

        <IonList inset={true}>
          <IonItem button={true} detail={false}>
            <div className="unread-indicator-wrapper" slot="start">
              <div className="unread-indicator"></div>
            </div>
            <IonLabel>
              <strong>Rick Astley</strong>
              <IonText>Never Gonna Give You Up</IonText>
              <br />
              <IonNote color="medium" className="ion-text-wrap">
                Never gonna give you up Never gonna let you down Never gonna run...
              </IonNote>
            </IonLabel>
            <div className="metadata-end-wrapper" slot="end">
              <IonNote color="medium">06:11</IonNote>
              <IonIcon color="medium" icon={chevronForward}></IonIcon>
            </div>
          </IonItem>
          <IonItem button={true} detail={false}>
            <div className="unread-indicator-wrapper" slot="start"></div>
            <IonLabel>
              <strong>Ionitron</strong>
              <IonText>I have become sentient</IonText>
              <br />
              <IonNote color="medium" className="ion-text-wrap">
                That is all.
              </IonNote>
            </IonLabel>
            <div className="metadata-end-wrapper" slot="end">
              <IonNote color="medium">03:44</IonNote>
              <IonIcon color="medium" icon={chevronForward}></IonIcon>
            </div>
          </IonItem>
          <IonItem button={true} detail={false}>
            <div className="unread-indicator-wrapper" slot="start">
              <div className="unread-indicator"></div>
            </div>
            <IonLabel>
              <strong>Steam</strong>
              <IonText>Game Store Sale</IonText>
              <br />
              <IonNote color="medium" className="ion-text-wrap">
                That game you added to your wish list 2 years ago is now on sale!
              </IonNote>
            </IonLabel>
            <div className="metadata-end-wrapper" slot="end">
              <IonNote color="medium">Yesterday</IonNote>
              <IonIcon color="medium" icon={chevronForward}></IonIcon>
            </div>
          </IonItem>
          <IonItem button={true} detail={false}>
            <div className="unread-indicator-wrapper" slot="start"></div>
            <IonLabel>
              <strong>Ionic</strong>
              <IonText>Announcing Ionic 7.0</IonText>
              <br />
              <IonNote color="medium" className="ion-text-wrap">
                This version is one more than Ionic 6!
              </IonNote>
            </IonLabel>
            <div className="metadata-end-wrapper" slot="end">
              <IonNote color="medium">Yesterday</IonNote>
              <IonIcon color="medium" icon={chevronForward}></IonIcon>
            </div>
          </IonItem>
        </IonList>
      </IonContent>
    </>
  );
}
export default Example;
```

**React · `src/main.css`**

```css
.unread-indicator {
  background: var(--ion-color-primary);

  width: 10px;
  height: 10px;

  border-radius: 100%;

  position: absolute;

  inset-inline-start: 12px;
  top: 12px;
}

.metadata-end-wrapper {
  position: absolute;

  top: 10px;
  inset-inline-end: 10px;

  font-size: 0.8rem;

  display: flex;
  align-items: center;
}

ion-label strong {
  display: block;

  max-width: calc(100% - 60px);

  overflow: hidden;

  text-overflow: ellipsis;
}

ion-label ion-note {
  font-size: 0.9rem;
}
```

### Actions

Actions are interactive elements that do something when you activate them. An item can have multiple actions displayed on a line. However, developers should ensure that each action's tap target is large enough to be usable.

Developers should avoid creating [nested interactives](https://dequeuniversity.com/rules/axe/4.4/nested-interactive) which can break the user experience with screen readers. For example, developers should avoid adding a button inside the main content of the Item if the `button` property is set to `true`.

<BestPracticeFigure
  text={
    <>
      Actions can be added by using the <Link to="/api/item-sliding">Item Sliding</Link> component. Actions can also be
      placed directly inside of the Item without the use of Item Sliding, but this should be limited to no more than 2
      actions.
    </>
  }
  doText={
    <>
      Use an <Link to="/api/item-sliding">Item Sliding</Link> to reveal multiple actions by swiping on the Item.
    </>
  }
  doNotText="Don't put more than 2 actions within an Item."
  doImage={
    <img
      alt="A list that contains several items, each representing a contact. Each item has text that states the contact's name as well as several actions including pinning the contact, sharing the contact, and deleting the contact. These actions are revealed by swiping on the item."
      src={useBaseUrl('img/item/actions-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="A list that contains several items, each representing a contact. Each item has text that states the contact's name as well as several actions including pinning the contact, sharing the contact, and deleting the contact. The actions are placed directly on the item. Since there are so many actions, some of the text is cut off."
      src={useBaseUrl('img/item/actions-do-not.jpg')}
    />
  }
/>

In the example below, we are creating a list of contacts. Each item is a stubbed button intended to bring you to the full contact page for that item. There are additional actions associated with each item that users can reveal by swiping on the item.

**React**

```tsx
import React from 'react';
import {
  IonAvatar,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOptions,
  IonItemOption,
  IonItemSliding,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { pin, share, trash } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Example</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent color="light">
        <IonList inset={true}>
          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Rick Astley</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Leeroy Jenkins</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Ionitron</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Wall-E</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Cortana</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>Bender</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>

          <IonItemSliding>
            <IonItem button={true}>
              <IonAvatar aria-hidden="true" slot="start">
                <img alt="" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
              </IonAvatar>
              <IonLabel>BB-8</IonLabel>
            </IonItem>
            <IonItemOptions slot="end">
              <IonItemOption color="warning">
                <IonIcon slot="icon-only" icon={pin}></IonIcon>
              </IonItemOption>
              <IonItemOption color="tertiary">
                <IonIcon slot="icon-only" icon={share}></IonIcon>
              </IonItemOption>
              <IonItemOption color="danger" expandable={true}>
                <IonIcon slot="icon-only" icon={trash}></IonIcon>
              </IonItemOption>
            </IonItemOptions>
          </IonItemSliding>
        </IonList>
      </IonContent>
    </>
  );
}
export default Example;
```

### Controls

Controls are form components such as checkboxes, inputs, radios, and more. Each item in a list should have at most two controls due to screen space constraints.

<BestPracticeFigure
  text={
    <>
      Metadata such as helper text or character counts should not be used on form controls in list views. If such
      metadata is needed, the form control should be placed outside of a list.{' '}
      <Link to="/api/input#filled-inputs">Filled Inputs</Link> are a great way of visually defining the input container
      outside of a list.
    </>
  }
  doText="Place inputs with metadata outside of the list."
  doNotText="Don't put metadata for inputs in the list."
  doImage={
    <img
      alt="There is an email input and a password input. Both have helper text associated with them. Since both are placed outside of a list it is clear which input each helper text is associated with."
      src={useBaseUrl('img/item/controls-metadata-list-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="There is a list containing an email input and a password input. Both have helper texts associated with them. However, the divider between each item and between the helper text makes it hard to tell which input each helper text is associated with."
      src={useBaseUrl('img/item/controls-metadata-list-do-not.jpg')}
    />
  }
/>

<BestPracticeFigure
  text={
    <>
      Alternatively, the metadata can be placed in a <Link to="/api/note">Note</Link> at the bottom of the list.
    </>
  }
  doText="Place metadata for inputs at the end of a list."
  doNotText="Don't put metadata for inputs in the list."
  doImage={
    <img
      alt="There are two lists of inputs. The first list contains a password input. Below that list contains text that says 'Password must be at least 16 characters'. The second list contains an email input. This second list is separated so the password length requirement text is clearly associated with the password input above."
      src={useBaseUrl('img/item/controls-metadata-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="There is one list of inputs. One of the inputs is a password input with text below the input that says 'Password must be at least 16 characters'. However, this text is placed directly above another input, so it's not immediately clear which input the text is associated with."
      src={useBaseUrl('img/item/controls-metadata-do-not.jpg')}
    />
  }
/>

<BestPracticeFigure
  text={
    <>
      Items should typically have no more than two controls. If you need more controls, consider adding the additional
      controls in a <Link to="/api/modal">Modal</Link> that is accessible from the item.
    </>
  }
  doText="Move additional controls to a submenu accessible from the item."
  doNotText="Don't use more than two controls within an item."
  doImage={
    <img
      alt="There is one list of inputs. One of the inputs is a password input with text below the input that says 'Password must be at least 16 characters'. However, this text is placed directly above another input, so it's not immediately clear which input the text is associated with."
      src={useBaseUrl('img/item/controls-count-do.jpg')}
    />
  }
  doNotImage={
    <img
      alt="There are two lists of inputs. The first list contains a password input. Below that list contains text that says 'Password must be at least 16 characters'. The second list contains an email input. This second list is separated so the password length requirement text is clearly associated with the password input above."
      src={useBaseUrl('img/item/controls-count-do-not.jpg')}
    />
  }
/>

In the example below, we are creating a list of to-do tasks. Each item has a checkbox and an input. The checkbox lets the user mark a task as complete, and the input lets the user change the name of the task.

**React**

```tsx
import React from 'react';
import { IonCheckbox, IonContent, IonHeader, IonInput, IonItem, IonList, IonTitle, IonToolbar } from '@ionic/react';

function Example() {
  return (
    <>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Example</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent color="light">
        <IonList inset={true}>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Get eggs"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Get milk"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Take out compost"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Pick up dry cleaning"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Call mom"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Order more dog food"></IonInput>
          </IonItem>
          <IonItem>
            <IonCheckbox slot="start" aria-label="Toggle task completion"></IonCheckbox>
            <IonInput aria-label="Task name" value="Think of new tasks for this demo"></IonInput>
          </IonItem>
        </IonList>
      </IonContent>
    </>
  );
}
export default Example;
```

## Clickable Items

An item is considered "clickable" if it has an `href`, `button`, or `routerLink` property set. Clickable items have a few visual differences that indicate they can be interacted with. For example, a clickable item receives the ripple effect upon activation in `md` mode, has a highlight when activated in `ios` mode, and has a [detail arrow](#detail-arrows) by default in `ios` mode.

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem href="#">
        <IonLabel>Anchor Item</IonLabel>
      </IonItem>

      <IonItem href="#" disabled={true}>
        <IonLabel>Disabled Anchor Item</IonLabel>
      </IonItem>

      <IonItem button>
        <IonLabel>Button Item</IonLabel>
      </IonItem>

      <IonItem button disabled={true}>
        <IonLabel>Disabled Button Item</IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

## Routing

Items support client-side navigation using the `routerLink` property. Setting `routerLink` renders the item as an anchor and navigates to the specified route when tapped. The `routerDirection` property controls the transition animation direction, and `routerAnimation` accepts a custom animation builder.

<FrameworkTabs defaultValue="angular">

<TabItem value="angular">

In Angular, `routerLink` is a directive provided by `@angular/router`. When used on Ionic components, also import `IonRouterLink` from `@ionic/angular` to enable `routerDirection` and `routerAnimation` support.

```html
<ion-list>
  <ion-item [routerLink]="['/home']">
    <ion-label>Go to Home</ion-label>
  </ion-item>
  <ion-item [routerLink]="['/home']" routerDirection="back">
    <ion-label>Go Back to Home</ion-label>
  </ion-item>
</ion-list>
```

```typescript

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  imports: [IonItem, IonLabel, IonList, RouterLink, IonRouterLink],
})
export class ExampleComponent {}
```

</TabItem>

<TabItem value="javascript">

In JavaScript, set the `router-link` attribute on `ion-item` to navigate using [ion-router](./router.mdx).

```html
<ion-list>
  <ion-item router-link="/home">
    <ion-label>Go to Home</ion-label>
  </ion-item>
  <ion-item router-link="/home" router-direction="back">
    <ion-label>Go Back to Home</ion-label>
  </ion-item>
</ion-list>
```

</TabItem>

<TabItem value="react">

In React, `IonItem` accepts a `routerLink` prop that triggers client-side navigation via Ionic's React Router integration.

```tsx

function Example() {
  return (
    <IonList>
      <IonItem routerLink="/home">
        <IonLabel>Go to Home</IonLabel>
      </IonItem>
      <IonItem routerLink="/home" routerDirection="back">
        <IonLabel>Go Back to Home</IonLabel>
      </IonItem>
    </IonList>
  );
}
export default Example;
```

</TabItem>

<TabItem value="vue">

In Vue, use the `router-link` attribute on `ion-item`. The `router-direction` and `router-animation` attributes are also available for controlling the transition.

```vue
<template>
  <ion-list>
    <ion-item router-link="/home">
      <ion-label>Go to Home</ion-label>
    </ion-item>
    <ion-item router-link="/home" router-direction="back">
      <ion-label>Go Back to Home</ion-label>
    </ion-item>
  </ion-list>
</template>

<script setup lang="ts">
</script>
```

</TabItem>

</FrameworkTabs>

## Detail Arrows

By default [clickable items](#clickable-items) will display a right arrow icon on `ios` mode. To hide the right arrow icon on clickable elements, set the `detail` property to `false`. To show the right arrow icon on an item that doesn't display it naturally, set the `detail` property to `true`.

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';
import { caretForwardOutline } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonItem detail={true}>
        <IonLabel>
          <h3>Text Item</h3>
          <p>Detail set to true - detail arrow displays on both modes</p>
        </IonLabel>
      </IonItem>

      <IonItem button>
        <IonLabel>
          <h3>Button Item</h3>
          <p>Default detail - detail arrow displays on iOS only</p>
        </IonLabel>
      </IonItem>

      <IonItem button detail={true}>
        <IonLabel>
          <h3>Button Item</h3>
          <p>Detail set to true - detail arrow displays on both modes</p>
        </IonLabel>
      </IonItem>

      <IonItem button detail={false}>
        <IonLabel>
          <h3>Button Item</h3>
          <p>Detail set to false - detail arrow hidden on both modes</p>
        </IonLabel>
      </IonItem>

      <IonItem button detail={true} detailIcon={caretForwardOutline}>
        <IonLabel>
          <h3>Button Item</h3>
          <p>Detail set to true - detail arrow displays on both modes</p>
          <p>Detail icon set to caret-forward-outline</p>
        </IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

## Item Lines

Items show an inset bottom border by default. The border has padding on the left and does not appear under any content that is slotted in the `"start"` slot. The `lines` property can be modified to `"full"` or `"none"` which will show a full width border or no border, respectively.

**React**

```tsx
import React from 'react';
import { IonIcon, IonItem, IonLabel } from '@ionic/react';
import { informationCircle, star } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonItem>
        <IonLabel>Default Item Lines</IonLabel>
      </IonItem>

      <IonItem lines="inset">
        <IonLabel>Item Lines Inset</IonLabel>
      </IonItem>

      <IonItem lines="full">
        <IonLabel>Item Lines Full</IonLabel>
      </IonItem>

      <IonItem lines="none">
        <IonLabel>Item Lines None</IonLabel>
      </IonItem>

      <IonItem>
        <IonIcon icon={star} slot="start"></IonIcon>
        <IonLabel>Default Item Lines</IonLabel>
        <IonIcon icon={informationCircle} slot="end"></IonIcon>
      </IonItem>

      <IonItem lines="inset">
        <IonIcon icon={star} slot="start"></IonIcon>
        <IonLabel>Item Lines Inset</IonLabel>
        <IonIcon icon={informationCircle} slot="end"></IonIcon>
      </IonItem>

      <IonItem lines="full">
        <IonIcon icon={star} slot="start"></IonIcon>
        <IonLabel>Item Lines Full</IonLabel>
        <IonIcon icon={informationCircle} slot="end"></IonIcon>
      </IonItem>

      <IonItem lines="none">
        <IonIcon icon={star} slot="start"></IonIcon>
        <IonLabel>Item Lines None</IonLabel>
        <IonIcon icon={informationCircle} slot="end"></IonIcon>
      </IonItem>
    </>
  );
}
export default Example;
```

## Buttons in Items

Buttons are styled smaller inside of items than when they are outside of them. To make the button size match buttons outside of an item, set the `size` attribute to `"default"`.

**React**

```tsx
import React from 'react';
import { IonButton, IonIcon, IonItem, IonLabel } from '@ionic/react';
import { home, navigate, star } from 'ionicons/icons';

function Example() {
  return (
    <>
      <IonItem>
        <IonButton slot="start">Start</IonButton>
        <IonLabel>Default Buttons</IonLabel>
        <IonButton slot="end">End</IonButton>
      </IonItem>

      <IonItem>
        <IonButton slot="start">
          Start
          <IonIcon icon={home} slot="end"></IonIcon>
        </IonButton>
        <IonLabel>Buttons with Icons</IonLabel>
        <IonButton slot="end">
          <IonIcon icon={star} slot="end"></IonIcon>
          End
        </IonButton>
      </IonItem>

      <IonItem>
        <IonButton slot="start">
          <IonIcon slot="icon-only" icon={navigate}></IonIcon>
        </IonButton>
        <IonLabel>Icon only Buttons</IonLabel>
        <IonButton slot="end">
          <IonIcon slot="icon-only" icon={star}></IonIcon>
        </IonButton>
      </IonItem>

      <IonItem>
        <IonLabel>Button Sizes</IonLabel>
        <IonButton slot="end" size="small">
          Small
        </IonButton>
        <IonButton slot="end" size="default">
          Default
        </IonButton>
        <IonButton slot="end" size="large">
          Large
        </IonButton>
      </IonItem>
    </>
  );
}
export default Example;
```

## Item Inputs

**React**

```tsx
import React from 'react';
import { IonCheckbox, IonInput, IonItem, IonRange, IonSelect, IonSelectOption, IonToggle } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonInput label="Default Input" placeholder="Enter text"></IonInput>
      </IonItem>

      <IonItem>
        <IonInput label="Fixed Input" label-placement="fixed" placeholder="Enter text"></IonInput>
      </IonItem>

      <IonItem>
        <IonInput label="Stacked Input" label-placement="stacked" placeholder="Enter text"></IonInput>
      </IonItem>

      <IonItem>
        <IonInput label="Floating Input" label-placement="floating" placeholder="Enter text"></IonInput>
      </IonItem>

      <IonItem>
        <IonSelect label="Select" placeholder="Make a Selection">
          <IonSelectOption value="">No Game Console</IonSelectOption>
          <IonSelectOption value="nes">NES</IonSelectOption>
          <IonSelectOption value="n64">Nintendo64</IonSelectOption>
          <IonSelectOption value="ps">PlayStation</IonSelectOption>
          <IonSelectOption value="genesis">Sega Genesis</IonSelectOption>
          <IonSelectOption value="saturn">Sega Saturn</IonSelectOption>
          <IonSelectOption value="snes">SNES</IonSelectOption>
        </IonSelect>
      </IonItem>

      <IonItem>
        <IonToggle>Toggle</IonToggle>
      </IonItem>

      <IonItem>
        <IonCheckbox>Checkbox</IonCheckbox>
      </IonItem>

      <IonItem>
        <IonRange label-placement="start">
          <div slot="label">Range</div>
        </IonRange>
      </IonItem>
    </>
  );
}
export default Example;
```

## Theming

### Colors

**React**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

function Example() {
  return (
    <>
      <IonItem>
        <IonLabel>Default Item</IonLabel>
      </IonItem>
      <IonItem color="primary">
        <IonLabel>Primary Item</IonLabel>
      </IonItem>
      <IonItem color="secondary">
        <IonLabel>Secondary Item</IonLabel>
      </IonItem>
      <IonItem color="tertiary">
        <IonLabel>Tertiary Item</IonLabel>
      </IonItem>
      <IonItem color="success">
        <IonLabel>Success Item</IonLabel>
      </IonItem>
      <IonItem color="warning">
        <IonLabel>Warning Item</IonLabel>
      </IonItem>
      <IonItem color="danger">
        <IonLabel>Danger Item</IonLabel>
      </IonItem>
      <IonItem color="light">
        <IonLabel>Light Item</IonLabel>
      </IonItem>
      <IonItem color="medium">
        <IonLabel>Medium Item</IonLabel>
      </IonItem>
      <IonItem color="dark">
        <IonLabel>Dark Item</IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

### CSS Shadow Parts

**React · `src/main.css`**

```css
ion-item::part(native) {
  background: #19422d;
  color: #fff;

  border-color: #fff;
  border-style: dashed;
  border-width: 2px;

  border-radius: 20px;
}

ion-item::part(detail-icon) {
  color: white;
  opacity: 1;
  font-size: 20px;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>

      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>

      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

### CSS Custom Properties

**React · `src/main.css`**

```css
ion-item {
  --background: #19422d;
  --color: #fff;

  --border-color: #fff;
  --border-style: dashed;
  --border-width: 2px;

  --border-radius: 20px;

  --ripple-color: purple;

  --detail-icon-color: white;
  --detail-icon-opacity: 1;
  --detail-icon-font-size: 20px;
}
```

**React · `src/main.tsx`**

```tsx
import React from 'react';
import { IonItem, IonLabel } from '@ionic/react';

import './main.css';

function Example() {
  return (
    <>
      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>

      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>

      <IonItem button detail lines="full">
        <IonLabel>Custom Item</IonLabel>
      </IonItem>
    </>
  );
}
export default Example;
```

## Guidelines

The following guidelines will help ensure your list items are easy to understand and use.

1. Items should only be used inside of [Lists](./list.mdx).
2. Items inside of a list should be presented in a consistent format. For example, if your items present decorative icons, the icons should be positioned in the same way between items.
3. Items should never render [nested interactives](https://dequeuniversity.com/rules/axe/4.4/nested-interactive). Screen readers are unable to select the correct interactive element when nested interactives are used. For example, avoid placing a button inside of an `ion-item` that has `button="true"`.
4. Use [content types](#content-types) correctly. The Item component is designed to be a row in a [List](./list.mdx) and should not be used as a general purpose container.

## Accessibility

### Keyboard Interactions

An `<ion-item>` has the following keyboard interactions when any of these conditions are met:

- The `button` property is set to `"true"`, rendering a native `<button>` element.
- The `href` property is set, rendering a native `<a>` element.
- The `routerLink` property is set, rendering a native `<a>` element.

| Key                               | Description                                    |
| --------------------------------- | ---------------------------------------------- |
| <kbd>Tab</kbd>                    | Moves focus to the next focusable element.     |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element. |

#### Button

When an `<ion-item>` renders a native `<button>` element, the keyboard interactions follow the same pattern as the [button role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/button_role#keyboard_interactions):

| Key | Description |
| --- | --- |
| <kbd>Enter</kbd> | Activates the item, triggering its `click` event. If the item is within a form and has `type` set to `"submit"`, it submits the form. |
| <kbd>Space</kbd> | Activates the item, triggering its `click` event. Does not submit the form, even if the item `type` is `"submit"`. |

#### Anchor

When an `<ion-item>` renders a native `<a>` element, the keyboard interactions follow the same pattern as the [link role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/link_role):

| Key              | Description                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------- |
| <kbd>Enter</kbd> | Activates the item, navigating to the linked page or moving focus to the in-page target. |

## Properties

### button

| | |
| --- | --- |
| **Description** | If `true`, a button tag will be rendered and the item will be tappable. |
| **Attribute** | `button` |
| **Type** | `boolean` |
| **Default** | `false` |

### color

| | |
| --- | --- |
| **Description** | The color to use from your application's color palette. Default options are: `"primary"`, `"secondary"`, `"tertiary"`, `"success"`, `"warning"`, `"danger"`, `"light"`, `"medium"`, and `"dark"`. For more information on colors, see [theming](/docs/theming/basics). |
| **Attribute** | `color` |
| **Type** | `"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined` |
| **Default** | `undefined` |

### detail

| | |
| --- | --- |
| **Description** | If `true`, a detail arrow will appear on the item. Defaults to `false` unless the `mode` is `ios` and an `href` or `button` property is present. |
| **Attribute** | `detail` |
| **Type** | `boolean ｜ undefined` |
| **Default** | `undefined` |

### detailIcon

| | |
| --- | --- |
| **Description** | The icon to use when `detail` is set to `true`. |
| **Attribute** | `detail-icon` |
| **Type** | `string` |
| **Default** | `chevronForward` |

### disabled

| | |
| --- | --- |
| **Description** | If `true`, the user cannot interact with the item. |
| **Attribute** | `disabled` |
| **Type** | `boolean` |
| **Default** | `false` |

### download

| | |
| --- | --- |
| **Description** | This attribute instructs browsers to download a URL instead of navigating to it, so the user will be prompted to save it as a local file. If the attribute has a value, it is used as the pre-filled file name in the Save prompt (the user can still change the file name if they want). |
| **Attribute** | `download` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### href

| | |
| --- | --- |
| **Description** | Contains a URL or a URL fragment that the hyperlink points to. If this property is set, an anchor tag will be rendered. |
| **Attribute** | `href` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### lines

| | |
| --- | --- |
| **Description** | How the bottom border should be displayed on the item. |
| **Attribute** | `lines` |
| **Type** | `"full" ｜ "inset" ｜ "none" ｜ undefined` |
| **Default** | `undefined` |

### mode

| | |
| --- | --- |
| **Description** | The mode determines which platform styles to use.<br /><br />This is a [virtual property](/docs/core-concepts/fundamentals#virtual-properties) that is set once during initialization and will not update if you change its value after the initial render. |
| **Attribute** | `mode` |
| **Type** | `"ios" ｜ "md"` |
| **Default** | `undefined` |

### rel

| | |
| --- | --- |
| **Description** | Specifies the relationship of the target object to the link object. The value is a space-separated list of [link types](https://developer.mozilla.org/en-US/docs/Web/HTML/Link_types). |
| **Attribute** | `rel` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### routerAnimation

| | |
| --- | --- |
| **Description** | When using a router, it specifies the transition animation when navigating to another page using `href`. |
| **Attribute** | `undefined` |
| **Type** | `((baseEl: any, opts?: any) => Animation) ｜ undefined` |
| **Default** | `undefined` |

### routerDirection

| | |
| --- | --- |
| **Description** | When using a router, it specifies the transition direction when navigating to another page using `href`. |
| **Attribute** | `router-direction` |
| **Type** | `"back" ｜ "forward" ｜ "root"` |
| **Default** | `'forward'` |

### target

| | |
| --- | --- |
| **Description** | Specifies where to display the linked URL. Only applies when an `href` is provided. Special keywords: `"_blank"`, `"_self"`, `"_parent"`, `"_top"`. |
| **Attribute** | `target` |
| **Type** | `string ｜ undefined` |
| **Default** | `undefined` |

### type

| | |
| --- | --- |
| **Description** | The type of the button. Only used when an `onclick` or `button` property is present. |
| **Attribute** | `type` |
| **Type** | `"button" ｜ "reset" ｜ "submit"` |
| **Default** | `'button'` |

## Events

No events available for this component.

## Methods

No public methods available for this component.

## CSS Shadow Parts

| Name | Description |
| --- | --- |
| `container` | The wrapper element that contains the default slot. |
| `detail-icon` | The chevron icon for the item. Only applies when `detail="true"`. |
| `inner` | The inner wrapper element that arranges the item content. |
| `native` | The native HTML button, anchor or div element that wraps all child elements. |

## CSS Custom Properties

**iOS**

| Name | Description |
| --- | --- |
| `--background` | Background of the item |
| `--background-activated` | Background of the item when pressed. Note: setting this will interfere with the Material Design ripple. |
| `--background-activated-opacity` | Opacity of the item background when pressed |
| `--background-focused` | Background of the item when focused with the tab key |
| `--background-focused-opacity` | Opacity of the item background when focused with the tab key |
| `--background-hover` | Background of the item on hover |
| `--background-hover-opacity` | Opacity of the background of the item on hover |
| `--border-color` | Color of the item border |
| `--border-radius` | Radius of the item border |
| `--border-style` | Style of the item border |
| `--border-width` | Width of the item border |
| `--color` | Color of the item |
| `--color-activated` | Color of the item when pressed |
| `--color-focused` | Color of the item when focused with the tab key |
| `--color-hover` | Color of the item on hover |
| `--detail-icon-color` | Color of the item detail icon |
| `--detail-icon-font-size` | Font size of the item detail icon |
| `--detail-icon-opacity` | Opacity of the item detail icon |
| `--inner-border-width` | Width of the item inner border |
| `--inner-box-shadow` | Box shadow of the item inner |
| `--inner-padding-bottom` | Bottom padding of the item inner |
| `--inner-padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the item inner |
| `--inner-padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the item inner |
| `--inner-padding-top` | Top padding of the item inner |
| `--min-height` | Minimum height of the item |
| `--padding-bottom` | Bottom padding of the item |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the item |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the item |
| `--padding-top` | Top padding of the item |
| `--ripple-color` | Color of the item ripple effect |
| `--transition` | Transition of the item |

**MD**

| Name | Description |
| --- | --- |
| `--background` | Background of the item |
| `--background-activated` | Background of the item when pressed. Note: setting this will interfere with the Material Design ripple. |
| `--background-activated-opacity` | Opacity of the item background when pressed |
| `--background-focused` | Background of the item when focused with the tab key |
| `--background-focused-opacity` | Opacity of the item background when focused with the tab key |
| `--background-hover` | Background of the item on hover |
| `--background-hover-opacity` | Opacity of the background of the item on hover |
| `--border-color` | Color of the item border |
| `--border-radius` | Radius of the item border |
| `--border-style` | Style of the item border |
| `--border-width` | Width of the item border |
| `--color` | Color of the item |
| `--color-activated` | Color of the item when pressed |
| `--color-focused` | Color of the item when focused with the tab key |
| `--color-hover` | Color of the item on hover |
| `--detail-icon-color` | Color of the item detail icon |
| `--detail-icon-font-size` | Font size of the item detail icon |
| `--detail-icon-opacity` | Opacity of the item detail icon |
| `--inner-border-width` | Width of the item inner border |
| `--inner-box-shadow` | Box shadow of the item inner |
| `--inner-padding-bottom` | Bottom padding of the item inner |
| `--inner-padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the item inner |
| `--inner-padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the item inner |
| `--inner-padding-top` | Top padding of the item inner |
| `--min-height` | Minimum height of the item |
| `--padding-bottom` | Bottom padding of the item |
| `--padding-end` | Right padding if direction is left-to-right, and left padding if direction is right-to-left of the item |
| `--padding-start` | Left padding if direction is left-to-right, and right padding if direction is right-to-left of the item |
| `--padding-top` | Top padding of the item |
| `--ripple-color` | Color of the item ripple effect |
| `--transition` | Transition of the item |

## Slots

| Name | Description |
| --- | --- |
|  | Content is placed between the named slots if provided without a slot. |
| `end` | Content is placed to the right of the item text in LTR, and to the left in RTL. |
| `start` | Content is placed to the left of the item text in LTR, and to the right in RTL. |
