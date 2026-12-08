---
name: ionic-components
description: 'Ionic Framework v8 and v9 (ion-* components) API reference lookup. Use when working with frontend ui with ionic framework, when writing, reviewing, or debugging Ionic markup, props, events, methods, slots, or CSS names — ion-button / ion-input / ion-modal / ion-datetime / ion-select / ion-toast / ion-tabs, Angular/React/Vue Ionic, "前端开发", "用户界面", "Ionic 组件", "组件 API", "属性/事件/插槽".'
---

# Ionic Components

Read the docs before answering. Do not guess API names.

## Lookup

Docs live at `~/.claude/skills/ionic-components/reference/api/<version>/<framework>/` (works offline).

- `<version>`: `v8` or `v9`.
- `<framework>`: `javascript`, `react`, `vue`, or `angular`. Pick the framework that matches the project. The API tables are the same in every framework; only the usage examples differ.
- File name = component name without `ion-`: `ion-tab-bar` → `tab-bar.md`.

```bash
D=~/.claude/skills/ionic-components/reference/api/v8/vue
sed -n '/^## Properties/,/^## Methods/p' $D/input.md   # slice one section
```

Component Index below links to `reference/api/v8/javascript/`. Replace `javascript` with the project's framework when needed.

Sections: `Properties`, `Methods`, `Events`, `Slots`, `CSS Shadow Parts`, `CSS Custom Properties`, plus prose (Basic Usage, Theming, Accessibility). Read the whole file if a slice is empty.

## Component Index

Grouped like the Ionic docs site. Each entry has a one-line description; open the file for the full API.

### Accordion

- [accordion](reference/api/v8/javascript/accordion.md) Accordions provide collapsible sections in your content to reduce vertical space while providing a way of organizing and grouping information. All `ion-accordion` components should be grouped inside `ion-accordion-group` components.
- [accordion-group](reference/api/v8/javascript/accordion-group.md) Accordion group is a container for accordion instances. It manages the state of the accordions and provides keyboard navigation.

### Action Sheet

- [action-sheet](reference/api/v8/javascript/action-sheet.md) An Action Sheet is a dialog that displays a set of options. It appears on top of the app's content, and must be manually dismissed by the user before they can resume interaction with the app. Destructive options are made obvious in `ios` mode. There are multiple ways to dismiss the action sheet, including tapping the backdrop or hitting the escape key on desktop.

### Alert

- [alert](reference/api/v8/javascript/alert.md) An Alert is a dialog that presents users with information or collects information from the user using inputs. An alert appears on top of the app's content, and must be manually dismissed by the user before they can resume interaction with the app. It can also optionally have a `header` , `subHeader` and `message` .

### Badge

- [badge](reference/api/v8/javascript/badge.md) Badges are inline block elements that usually appear near another element. Typically they contain a number or other characters. They can be used as a notification that there are additional items associated with an element and indicate how many items there are. Badges are hidden if no content is passed in.

### Breadcrumbs

- [breadcrumb](reference/api/v8/javascript/breadcrumb.md) A Breadcrumb is a single navigation item that is a child of the Breadcrumbs component. A breadcrumb can link elsewhere in an app or it can be plain text. Each breadcrumb has a separator between it and the next breadcrumb and can optionally contain an icon.
- [breadcrumbs](reference/api/v8/javascript/breadcrumbs.md) Breadcrumbs are navigation items that are used to indicate where a user is on an app or site. They should be used for large sites and apps with hierarchically arranged pages. Breadcrumbs can be collapsed based on the maximum number that can show, and the collapsed indicator can be clicked on to present a popover with more information or expand the collapsed breadcrumbs.

### Button

- [button](reference/api/v8/javascript/button.md) Buttons provide a clickable element, which can be used in forms, or anywhere that needs simple, standard button functionality. They may display text, icons, or both. Buttons can be styled with several attributes to look a specific way.
- [ripple-effect](reference/api/v8/javascript/ripple-effect.md) The ripple effect component adds the [Material Design ink ripple interaction effect](https://material.io/develop/web/supporting/ripple) . This component can only be used inside of an `<ion-app>` and can be added inside of any element.

### Card

- [card](reference/api/v8/javascript/card.md) Cards are containers that display content such as text, images, buttons, and lists. A card can be a single component, but is often made up of a header, title, subtitle, and content. Cards are broken up into several components to accommodate this structure: [card header](/docs/api/card-header) , [card title](/docs/api/card-title) , [card subtitle](/docs/api/card-subtitle) , and [card content](/docs/api/card-content) .
- [card-content](reference/api/v8/javascript/card-content.md) Card content is a child component of card that adds padding around its contents. It is recommended that any text content for a card should be placed inside of card content.
- [card-header](reference/api/v8/javascript/card-header.md) Card header is a child component of card that should be placed before the card content. It can contain a [card title](/docs/api/card-title) and a [card subtitle](/docs/api/card-subtitle) .
- [card-subtitle](reference/api/v8/javascript/card-subtitle.md) Card subtitle is a child component of card that should be placed inside of a [card header](/docs/api/card-header) .
- [card-title](reference/api/v8/javascript/card-title.md) Card title is a child component of card that should be placed inside of a [card header](/docs/api/card-header) .

### Checkbox

- [checkbox](reference/api/v8/javascript/checkbox.md) Checkboxes allow the selection of multiple options from a set of options. They appear as checked (ticked) when activated. Clicking on a checkbox will toggle the `checked` property. They can also be checked programmatically by setting the `checked` property.

### Chip

- [chip](reference/api/v8/javascript/chip.md) Chips represent complex entities in small blocks, such as a contact. A chip can contain several different elements such as avatars, text, and icons.

### Content

- [app](reference/api/v8/javascript/app.md) App is a container element for an Ionic application. There should only be one `<ion-app>` element per project. An app can have many Ionic components including menus, headers, content, and footers. The overlay components get appended to the `<ion-app>` when they are presented.
- [content](reference/api/v8/javascript/content.md) The content component provides an easy to use content area with some useful methods to control the scrollable area. There should only be one content in a single view.

### Date & Time Pickers

- [datetime](reference/api/v8/javascript/datetime.md) Datetimes present a calendar interface and time wheel, making it easy for users to select dates and times. Datetimes are similar to the native `input` elements of `datetime-local` , however, Ionic Framework's Datetime component makes it easy to display the date and time in the preferred format, and manage the datetime values.
- [datetime-button](reference/api/v8/javascript/datetime-button.md) Datetime Button links with a [Datetime](/docs/api/datetime) component to display the formatted date and time. It also provides buttons to present the datetime in a modal, popover, and more.
- [picker](reference/api/v8/javascript/picker.md) A Picker displays one or more columns with options for users to choose from.
- [picker-column](reference/api/v8/javascript/picker-column.md) An individual column within a picker. Visit the [`ion-picker`](/docs/api/picker) documentation for more details.
- [picker-column-option](reference/api/v8/javascript/picker-column-option.md) An individual column option in a picker. Visit the [`ion-picker`](/docs/api/picker) documentation for more details.
- [picker-legacy](reference/api/v8/javascript/picker-legacy.md) Deprecation Notice `ion-picker-legacy` is deprecated and will be removed in the next major release. Migrate to [`ion-picker`](/docs/api/picker) as soon as possible.

### Floating Action Button

- [fab](reference/api/v8/javascript/fab.md) Fabs are container elements that contain one or more [fab buttons](/docs/api/fab-button) . They should be placed in a fixed position that does not scroll with the content. Fabs should have one main fab button. Fabs can also contain one or more [fab lists](/docs/api/fab-list) which contain related buttons that show when the main fab button is clicked.
- [fab-button](reference/api/v8/javascript/fab-button.md) Floating Action Buttons (FABs) represent the primary action in an application. By default, they have a circular shape. When pressed, the button may open more related actions.
- [fab-list](reference/api/v8/javascript/fab-list.md) The fab list component is a container for multiple [fab buttons](/docs/api/fab-button) . It contains actions related to the main fab button and is flung out on click. To specify what side the buttons should appear on, set the `side` property to `"start"` , `"end"` , `"top"` , or `"bottom"` .

### Grid

- [grid](reference/api/v8/javascript/grid.md) The grid is a powerful mobile-first flexbox system for building custom layouts. It is composed of three units — a grid, [row(s)](/docs/api/row) and [column(s)](/docs/api/col) . Columns will expand to fill the row, and will resize to fit additional columns. It is based on a 12 column layout with different breakpoints based on the screen size. The number of columns can be customized using CSS.
- [col](reference/api/v8/javascript/col.md) Columns are cellular components of the [grid](/docs/api/grid) system and go inside of a [row](/docs/api/row) . They will expand to fill the row. All content within a grid should go inside of a column.
- [row](reference/api/v8/javascript/row.md) Rows are horizontal components of the [grid](/docs/api/grid) system and contain varying numbers of [columns](/docs/api/col) . They ensure the columns are positioned properly.

### Icons

- [icon](reference/api/v8/javascript/icon.md) Icon is a simple component made available through the [Ionicons](https://ionic.io/ionicons) library, which comes pre-packaged by default with all Ionic Framework applications. It can be used to display any icon from the Ionicons set, or a custom SVG. It also has support for styling such as size and color.

### Infinite Scroll

- [infinite-scroll](reference/api/v8/javascript/infinite-scroll.md) The Infinite Scroll component calls an action to be performed when the user scrolls a specified distance from the bottom or top of the page.
- [infinite-scroll-content](reference/api/v8/javascript/infinite-scroll-content.md) The `ion-infinite-scroll-content` component is the default child used by the `ion-infinite-scroll` . It displays an infinite scroll spinner that looks best based on the platform and changes the look depending on the infinite scroll's state. The default spinner can be changed and text can be added by setting the `loadingSpinner` and `loadingText` properties.

### Inputs

- [input](reference/api/v8/javascript/input.md) The input component is a wrapper to the HTML input element with custom styling and additional functionality. It accepts most of the same properties as the HTML input and integrates with the keyboard on mobile devices.
- [input-password-toggle](reference/api/v8/javascript/input-password-toggle.md) The InputPasswordToggle component is a companion component to [Input](/docs/api/input) . It allows users to toggle the visibility of text in a password input.
- [input-otp](reference/api/v8/javascript/input-otp.md) The Input OTP component is a specialized input component designed for entering one-time passwords (OTP). It provides a user-friendly interface for entering verification codes with support for multiple input boxes and automatic focus management.
- [textarea](reference/api/v8/javascript/textarea.md) The textarea component is used for multi-line text input. A native textarea element is rendered inside of the component. The user experience and interactivity of the textarea component is improved by having control over the native textarea.

### Item

- [item](reference/api/v8/javascript/item.md) Items are elements that can contain text, icons, avatars, images, inputs, and any other native or custom elements. Items should only be used as rows in a [List](/docs/api/list) with other items. Items can be swiped, deleted, reordered, edited, and more.
- [item-divider](reference/api/v8/javascript/item-divider.md) Item dividers are block elements that can be used to separate [items](/docs/api/item) in a list. They are similar to list headers, but instead of only being placed at the top of a list, they should go in between groups of items.
- [item-group](reference/api/v8/javascript/item-group.md) Item groups are containers that organize similar [items](/docs/api/item) together. They can contain [item dividers](/docs/api/item-divider) to divide the items into multiple sections. They can also be used to group [sliding items](/docs/api/item-sliding) .
- [item-sliding](reference/api/v8/javascript/item-sliding.md) A sliding item contains an item that can be dragged to reveal option buttons. It requires an [item](/docs/api/item) component as a child. All options to reveal should be placed in the [item options](/docs/api/item-options) element.
- [item-options](reference/api/v8/javascript/item-options.md) The item options component is a container for the [item option](/docs/api/item-option) buttons in a sliding item. These buttons can be placed either on the start or end side .
- [item-option](reference/api/v8/javascript/item-option.md) The item option component is an button for a sliding item. It must be placed inside of [item options](/docs/api/item-options) . The `ionSwipe` event and the `expandable` property can be combined to create a full swipe action for the item.
- [label](reference/api/v8/javascript/label.md) Label is an element used primarily to add text content to [Item](/docs/api/item) components. Label can also be used inside of form control components such as [Input](/docs/api/input) or [Radio](/docs/api/radio) when specifying the visible label, but it is not required.
- [note](reference/api/v8/javascript/note.md) Notes are text elements generally used as subtitles that provide more information. They are styled to appear grey by default. Notes can be used in an item as metadata text.

### List

- [list](reference/api/v8/javascript/list.md) Lists are made up of multiple rows of [items](/docs/api/item) which can contain text, buttons, toggles, icons, thumbnails, and much more. Lists generally contain items with similar data content, such as images and text.
- [list-header](reference/api/v8/javascript/list-header.md) List headers are block elements that are used to describe the contents of a [list](/docs/api/list) . Unlike [item dividers](/docs/api/item-divider) , list headers should only be used once at the top of a list of [items](/docs/api/item) .

### Media

- [avatar](reference/api/v8/javascript/avatar.md) Avatars are circular components that usually wrap an image or icon. They can be used to represent a person or an object.
- [icon](reference/api/v8/javascript/icon.md) Icon is a simple component made available through the [Ionicons](https://ionic.io/ionicons) library, which comes pre-packaged by default with all Ionic Framework applications. It can be used to display any icon from the Ionicons set, or a custom SVG. It also has support for styling such as size and color.
- [img](reference/api/v8/javascript/img.md) Img is a tag that will lazily load an image whenever the tag is in the viewport. This is extremely useful when generating a large list as images are only loaded when they're visible. The component uses [Intersection Observer](https://caniuse.com/#feat=intersectionobserver) internally, which is supported in most modern browsers, but falls back to a `setTimeout` when it is not supported.
- [thumbnail](reference/api/v8/javascript/thumbnail.md) Thumbnails are square components that usually wrap an image or icon. They can be used to make it easier to display a group of larger images or provide a preview of the full-size image.

### Menu

- [menu](reference/api/v8/javascript/menu.md) The menu component is a navigation drawer that slides in from the side of the current view. By default, it uses the start side, making it slide in from the left for LTR and right for RTL, but the side can be overridden. The menu will be displayed differently based on the mode, however the display type can be changed to any of the available menu types.
- [menu-button](reference/api/v8/javascript/menu-button.md) The Menu Button component contains an icon and automatically adds functionality to open a menu when clicked.
- [menu-toggle](reference/api/v8/javascript/menu-toggle.md) The Menu Toggle component can be used to toggle a menu open or closed.
- [split-pane](reference/api/v8/javascript/split-pane.md) A split pane is useful when creating multi-view layouts. It allows UI elements, like menus, to be displayed as the viewport width increases.

### Modal

- [modal](reference/api/v8/javascript/modal.md) A Modal is a dialog that appears on top of the app's content, and must be dismissed by the app before interaction can resume. It is useful as a select component when there are a lot of options to choose from, or when filtering items in a list, as well as many other use cases.
- [backdrop](reference/api/v8/javascript/backdrop.md) Backdrops are full screen components that overlay other components. They are useful behind components that transition in on top of other content and can be used to dismiss that component.

### Navigation

- [nav](reference/api/v8/javascript/nav.md) Nav is a standalone component for loading arbitrary components and pushing new components on to the stack.
- [nav-link](reference/api/v8/javascript/nav-link.md) A navigation link is used to navigate to a specified component. The component can be navigated to by going `forward` , `back` or as a `root` component.

### Popover

- [popover](reference/api/v8/javascript/popover.md) A Popover is a dialog that appears on top of the current page. It can be used for anything, but generally it is used for overflow actions that don't fit in the navigation bar.

### Progress Indicators

- [loading](reference/api/v8/javascript/loading.md) An overlay that can be used to indicate activity while blocking user interaction. The loading indicator appears on top of the app's content, and can be dismissed by the app to resume user interaction with the app. It includes an optional backdrop, which can be disabled by setting `showBackdrop: false` upon creation.
- [progress-bar](reference/api/v8/javascript/progress-bar.md) Progress bars inform users about the status of ongoing processes, such as loading an app, submitting a form, or saving updates. There are two types of progress bars: `determinate` and `indeterminate` .
- [skeleton-text](reference/api/v8/javascript/skeleton-text.md) Skeleton Text is a component for rendering placeholder content. The element will render a gray block at the specified width.
- [spinner](reference/api/v8/javascript/spinner.md) The Spinner component provides a variety of animated SVG spinners. Spinners are visual indicators that the app is loading content or performing another process that the user needs to wait on.

### Radio

- [radio](reference/api/v8/javascript/radio.md) Radios should be used inside of a [radio group](/docs/api/radio-group) . Pressing a radio will check it and uncheck the previously selected radio, if there is one. They can also be checked programmatically by setting the value property of the parent radio group to the value of the radio.
- [radio-group](reference/api/v8/javascript/radio-group.md) A radio group is a container for a group of [radios](/docs/api/radio) . It allows a user to select at most one radio button from a set. Checking one radio button that belongs to a radio group unchecks any previous checked radio button within the same group. For example usage of the radio group, see the [radio](/docs/api/radio) documentation.

### Range

- [range](reference/api/v8/javascript/range.md) The Range slider lets users select from a range of values by moving the slider knob. By default one knob controls the value of the range. This behavior can be customized using dual knobs .

### Refresher

- [refresher](reference/api/v8/javascript/refresher.md) Refresher provides pull-to-refresh functionality on a content component. The pull-to-refresh pattern lets a user pull down on a list of data in order to retrieve more data.
- [refresher-content](reference/api/v8/javascript/refresher-content.md) The refresher content contains the text, icon and spinner to display during a pull-to-refresh. Ionic displays a pulling icon and refreshing spinner based on the platform. However, the default icon, spinner, and text can be customized based on the state of the refresher.

### Reorder

- [reorder](reference/api/v8/javascript/reorder.md) Reorder is a component that allows an item to be dragged to change its order within a group of items. It must be used within a [reorder group](/docs/api/reorder-group) to provide a visual drag and drop interface.
- [reorder-group](reference/api/v8/javascript/reorder-group.md) The reorder group is a container for items using the [reorder](/docs/api/reorder) component. When the user drags an item and drops it, the `ionReorderEnd` event is dispatched. A handler for this event should be implemented that calls the `complete` method.

### Routing

- [router](reference/api/v8/javascript/router.md) The router is a component for handling routing inside vanilla and Stencil JavaScript projects.
- [router-link](reference/api/v8/javascript/router-link.md) The router link component is used for navigating to a specified link. Similar to the browser's anchor tag, it can accept a href for the location, and a direction for the transition animation.
- [router-outlet](reference/api/v8/javascript/router-outlet.md) The router outlet behaves in a similar way to Angular's built-in router outlet component and Vue's router view component, but contains the logic for providing a stacked navigation, and animating views in and out.
- [route](reference/api/v8/javascript/route.md) The route component takes a component and renders it when the Browser URL matches the url property.
- [route-redirect](reference/api/v8/javascript/route-redirect.md) A route redirect can only be used with an `ion-router` as a direct child of it.

### Searchbar

- [searchbar](reference/api/v8/javascript/searchbar.md) Searchbars represent a text field that can be used to search through a collection. They can be displayed inside of a toolbar or the main content. A searchbar should be used instead of an input to search lists.

### Segment

- [segment](reference/api/v8/javascript/segment.md) Segments display a group of related buttons, sometimes known as segmented controls, in a horizontal row. They can be displayed inside of a toolbar or the main content.
- [segment-button](reference/api/v8/javascript/segment-button.md) Segment buttons are groups of related buttons inside of a [segment](/docs/api/segment) . They are displayed in a horizontal row. A segment button can be selected by default by setting the `value` of the segment to the `value` of the segment button. Only one segment button can be selected at a time.
- [segment-content](reference/api/v8/javascript/segment-content.md) Segment content is a wrapper element used to control the display of child elements when using swipeable segments. Segment content elements are children of a single [segment view](/docs/api/segment-view) instance that is linked to a [segment](/docs/api/segment) . See our [swipeable segments](/docs/api/segment#swipeable-segments) documentation for more information on how to use segment contents.
- [segment-view](reference/api/v8/javascript/segment-view.md) Segment view is a wrapper element that links a group of [segment contents](/docs/api/segment-content) to a [segment](/docs/api/segment) when using swipeable segments. See our [swipeable segments](/docs/api/segment#swipeable-segments) documentation for more information on how to use segment views.

### Select

- [select](reference/api/v8/javascript/select.md) Selects are form controls to select an option, or options, from a set of options. When a user taps the select, a dialog appears with all of the options in a large, easy to select list.
- [select-option](reference/api/v8/javascript/select-option.md) Select Options are components that are child elements of a Select. Each option defined is passed and displayed in the Select dialog.

### Tabs

- [tabs](reference/api/v8/javascript/tabs.md) Tabs are a top level navigation component to implement a tab-based navigation. The component is a container of individual [Tab](/docs/api/tab) components.
- [tab](reference/api/v8/javascript/tab.md) The tab component is a child component of [tabs](/docs/api/tabs) . Each tab can contain a top level navigation stack for an app or a single view. An app can have many tabs, all with their own independent navigation.
- [tab-bar](reference/api/v8/javascript/tab-bar.md) The tab bar is a UI component that contains a set of [tab buttons](/docs/api/tab-button) . A tab bar must be provided inside of [tabs](/docs/api/tabs) to communicate with each [tab](/docs/api/tab) .
- [tab-button](reference/api/v8/javascript/tab-button.md) A tab button is a UI component that is placed inside of a [tab bar](/docs/api/tab-bar) . The tab button can specify the layout of the icon and label and connect to a [tab view](/docs/api/tab) .

### Toast

- [toast](reference/api/v8/javascript/toast.md) A Toast is a subtle notification commonly used in modern applications. It can be used to provide feedback about an operation or to display a system message. The toast appears on top of the app's content, and can be dismissed by the app to resume user interaction with the app.

### Toggle

- [toggle](reference/api/v8/javascript/toggle.md) Toggles are switches that change the state of a single option. They can be switched on or off by pressing or swiping them. Toggles can also be checked programmatically by setting the `checked` property.

### Toolbar

- [toolbar](reference/api/v8/javascript/toolbar.md) Toolbars are generally positioned above or below content and provide content and actions for the current screen. When placed within the [content](/docs/api/content) , toolbars will scroll with the content.
- [header](reference/api/v8/javascript/header.md) Header is a root component of a page that aligns itself to the top of the page. It is recommended to be used as a wrapper for one or more [toolbars](/docs/api/toolbar) , but it can be used to wrap any element. When a toolbar is used inside of a header, the content will be adjusted so it is sized correctly, and the header will account for any device safe areas.
- [footer](reference/api/v8/javascript/footer.md) Footer is a root component of a page that aligns itself to the bottom of the page. It is recommended to be used as a wrapper for one or more [toolbars](/docs/api/toolbar) , but it can be used to wrap any element. When a toolbar is used inside of a footer, the content will be adjusted so it is sized correctly, and the footer will account for any device safe areas.
- [title](reference/api/v8/javascript/title.md) Title is a text component that sets the title for a [toolbar](/docs/api/toolbar) . It can be used to describe the screen or section a user is currently on or the app being used.
- [buttons](reference/api/v8/javascript/buttons.md) The Buttons component is a container element. It should be used inside of a [toolbar](/docs/api/toolbar) and can contain several types of buttons, including standard [buttons](/docs/api/button) , [menu buttons](/docs/api/menu-button) , and [back buttons](/docs/api/back-button) .
- [back-button](reference/api/v8/javascript/back-button.md) The back button navigates back in the app's history when clicked. It is only displayed when there is history in the navigation stack, unless `defaultHref` is set. The back button displays different text and icon based on the mode, but this can be customized.

### Typography

- [text](reference/api/v8/javascript/text.md) The text component is a simple component that can be used to style the text color of any element. The `ion-text` element should wrap the element in order to change the text color of that element.

## Rules

- **Attribute vs property**: the `**Attribute**` row is kebab-case for HTML; the camelCase property is for framework code. Both come from the doc; never rename to taste.
- **Missing means absent**: if an attribute, event, method, slot, part, or CSS variable is not in its section, it does not exist in the version you read (v8 or v9).
- **Events**: docs list shorthand (`didDismiss`) and prefixed name (`ionModalDidDismiss`). Angular `(ionModalDidDismiss)`, React `onIonModalDidDismiss`, Vue `@ionModalDidDismiss`. Overlay `detail` is `OverlayEventDetail` (`data`, `role`).
- **Overlays**: prefer inline `isOpen` (v8 recommended); use `*Controller` only when no template exists. Do not hand-roll overlay markup.
- **Styling**: shadow components only via `::part()` or CSS variables; scoped components need `cssClass` + higher specificity. Use palette colors, not hex.

## Known Gaps

- Usage examples are included per framework (`javascript`, `react`, `vue`, `angular`) under `reference/api/<version>/<framework>/`.
- `icon.md` has no API tables (icon list lives on ionic.io/ionicons).
- v9 is generated for `chip` only. Other v9 components are not generated yet.
- Regenerate docs from the generator script (needs `git` and network). The script clones ionic-docs into `.tmp/`, reads it, and deletes the clone:
  ```bash
  node ~/.claude/skills/ionic-components/get_components_docs.js --version=v8
  node ~/.claude/skills/ionic-components/get_components_docs.js --version=v9 --only=chip
  ```
  Use `--only=<component>` (comma-separated) to limit the run.

## Web Backup

Use only when the file is missing locally or a fact looks stale. Say that you used the network.

- Component: `https://raw.githubusercontent.com/Justin26l/refs/heads/main/api/<component>.md`
- Rendered: `https://ionicframework.com/docs/api/<component>`
