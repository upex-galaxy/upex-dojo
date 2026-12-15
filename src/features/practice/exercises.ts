export type ExerciseCategory
  = | 'input'
    | 'feedback'
    | 'data'
    | 'navigation'
    | 'media'
    | 'layout'
    | 'interaction'
    | 'forms';

export type ExerciseIconKey
  = | 'button'
    | 'textField'
    | 'dropdown'
    | 'checkbox'
    | 'radio'
    | 'slider'
    | 'calendar'
    | 'modal'
    | 'tooltip'
    | 'alert'
    | 'badge'
    | 'popover'
    | 'table'
    | 'pagination'
    | 'menu'
    | 'breadcrumb'
    | 'multiSelect'
    | 'autocomplete'
    | 'carousel'
    | 'form'
    | 'toggle'
    | 'accordion'
    | 'tabs'
    | 'scrollArea'
    | 'separator'
    | 'progress'
    | 'toast'
    | 'dragDrop'
    | 'upload'
    | 'download';

export interface ExerciseItem {
  slug: string
  name: string
  iconKey: ExerciseIconKey
  href: string
  category: ExerciseCategory
  goal: string
}

export const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  input: 'Input',
  feedback: 'Feedback',
  data: 'Data',
  navigation: 'Navigation',
  media: 'Media',
  layout: 'Layout',
  interaction: 'Interaction',
  forms: 'Forms',
};

export const EXERCISES: ExerciseItem[] = [
  { slug: 'buttons', name: 'Buttons', iconKey: 'button', href: '/components/input/buttons', category: 'input', goal: 'Assert single, double, and right-click counters.' },
  { slug: 'text-fields', name: 'Text Fields', iconKey: 'textField', href: '/components/input/text-fields', category: 'input', goal: 'Type, clear, and validate text inputs.' },
  { slug: 'dropdown-menus', name: 'Dropdown Menus', iconKey: 'dropdown', href: '/components/input/dropdown-menus', category: 'input', goal: 'Open menus and verify selected options.' },
  { slug: 'checkboxes', name: 'Checkboxes', iconKey: 'checkbox', href: '/components/input/checkboxes', category: 'input', goal: 'Toggle checked and indeterminate states.' },
  { slug: 'radio-buttons', name: 'Radio Buttons', iconKey: 'radio', href: '/components/input/radio-buttons', category: 'input', goal: 'Switch mutually exclusive radio choices.' },
  { slug: 'sliders', name: 'Sliders', iconKey: 'slider', href: '/components/input/sliders', category: 'input', goal: 'Adjust numeric ranges by pointer or keyboard.' },
  { slug: 'date-pickers', name: 'Date Pickers', iconKey: 'calendar', href: '/components/input/date-pickers', category: 'input', goal: 'Pick calendar dates and verify formatted output.' },
  { slug: 'modals', name: 'Modals', iconKey: 'modal', href: '/components/feedback/modals', category: 'feedback', goal: 'Open, interact with, and dismiss dialogs.' },
  { slug: 'tooltips', name: 'Tooltips', iconKey: 'tooltip', href: '/components/feedback/tooltips', category: 'feedback', goal: 'Hover or focus triggers to reveal helper text.' },
  { slug: 'alerts', name: 'Alerts', iconKey: 'alert', href: '/components/feedback/alerts', category: 'feedback', goal: 'Verify status banners and alert roles.' },
  { slug: 'badges', name: 'Badges', iconKey: 'badge', href: '/components/feedback/badges', category: 'feedback', goal: 'Check badge variants and status labels.' },
  { slug: 'popovers', name: 'Popovers', iconKey: 'popover', href: '/components/feedback/popovers', category: 'feedback', goal: 'Toggle floating panels and verify focus.' },
  { slug: 'tables', name: 'Tables', iconKey: 'table', href: '/components/data/tables', category: 'data', goal: 'Search, sort, select rows, and test empty states.' },
  { slug: 'pagination', name: 'Pagination', iconKey: 'pagination', href: '/components/navigation/pagination', category: 'navigation', goal: 'Navigate pages and assert active page state.' },
  { slug: 'menus', name: 'Navigation Menus', iconKey: 'menu', href: '/components/navigation/menus', category: 'navigation', goal: 'Traverse nested navigation links cleanly.' },
  { slug: 'breadcrumbs', name: 'Breadcrumbs', iconKey: 'breadcrumb', href: '/components/navigation/breadcrumbs', category: 'navigation', goal: 'Verify trail hierarchy and active item.' },
  { slug: 'multi-select-dropdowns', name: 'Multi-Select', iconKey: 'multiSelect', href: '/components/input/multi-select-dropdowns', category: 'input', goal: 'Select and remove multiple tagged options.' },
  { slug: 'autocomplete-fields', name: 'Autocomplete Fields', iconKey: 'autocomplete', href: '/components/input/autocomplete-fields', category: 'input', goal: 'Filter suggestions and choose a match.' },
  { slug: 'carousels', name: 'Carousels', iconKey: 'carousel', href: '/components/media/carousels', category: 'media', goal: 'Step through slides and assert visible content.' },
  { slug: 'dynamic-forms', name: 'Dynamic Forms', iconKey: 'form', href: '/components/input/dynamic-forms', category: 'input', goal: 'Add, edit, and remove repeated form rows.' },
  { slug: 'toggle-buttons', name: 'Toggle Buttons', iconKey: 'toggle', href: '/components/input/toggle-buttons', category: 'input', goal: 'Verify pressed state on single and group toggles.' },
  { slug: 'accordions', name: 'Accordions', iconKey: 'accordion', href: '/components/layout/accordions', category: 'layout', goal: 'Expand and collapse disclosure panels.' },
  { slug: 'tabs', name: 'Tabs', iconKey: 'tabs', href: '/components/layout/tabs', category: 'layout', goal: 'Switch tab panels and verify active content.' },
  { slug: 'scroll-areas', name: 'Scroll Areas', iconKey: 'scrollArea', href: '/components/layout/scroll-areas', category: 'layout', goal: 'Scroll overflow containers to reach hidden items.' },
  { slug: 'separators', name: 'Separators', iconKey: 'separator', href: '/components/layout/separators', category: 'layout', goal: 'Inspect horizontal and vertical dividers.' },
  { slug: 'progress-bars', name: 'Progress Bars', iconKey: 'progress', href: '/components/feedback/progress-bars', category: 'feedback', goal: 'Track percentage updates on progress meters.' },
  { slug: 'toast-notifications', name: 'Toast Notifications', iconKey: 'toast', href: '/components/feedback/toast-notifications', category: 'feedback', goal: 'Trigger transient toasts and assert live copy.' },
  { slug: 'drag-and-drop', name: 'Drag-and-Drop', iconKey: 'dragDrop', href: '/components/interaction/drag-and-drop', category: 'interaction', goal: 'Drag items between targets and verify order.' },
  { slug: 'file-uploads', name: 'File Uploads', iconKey: 'upload', href: '/components/input/file-uploads', category: 'input', goal: 'Attach files and assert upload feedback.' },
  { slug: 'file-downloads', name: 'File Downloads', iconKey: 'download', href: '/components/interaction/file-downloads', category: 'interaction', goal: 'Trigger file downloads and check payloads.' },
  { slug: 'shipping-information', name: 'Shipping Form', iconKey: 'form', href: '/components/forms/shipping-information', category: 'forms', goal: 'Validate required fields and submit shipping data.' },
];

export const EXERCISE_CATEGORIES: ExerciseCategory[] = Array.from(
  new Set(EXERCISES.map(item => item.category)),
);

export function filterExercises(params: { query: string, category: ExerciseCategory | 'all' }): ExerciseItem[] {
  const normalized = params.query.trim().toLowerCase();
  return EXERCISES.filter((exercise) => {
    const matchesCategory = params.category === 'all' || exercise.category === params.category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      exercise.name.toLowerCase().includes(normalized)
      || exercise.goal.toLowerCase().includes(normalized)
      || exercise.category.toLowerCase().includes(normalized)
      || exercise.slug.toLowerCase().includes(normalized)
    );
  });
}
