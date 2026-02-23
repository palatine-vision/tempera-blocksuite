import { BulletedListIcon, CheckBoxIcon, CodeBlockIcon, DividerIcon, Heading1Icon, Heading2Icon, Heading3Icon, Heading4Icon, Heading5Icon, Heading6Icon, NumberedListIcon, QuoteIcon, TextIcon, } from '@blocksuite/affine-components/icons';
export const BUTTON_GROUP_LENGTH = 10;
const LIST_ITEMS = [
    {
        flavour: 'affine:list',
        type: 'bulleted',
        name: 'Bulleted List',
        description: 'A simple bulleted list.',
        icon: BulletedListIcon,
        tooltip: 'Drag/Click to insert Bulleted List',
    },
    {
        flavour: 'affine:list',
        type: 'numbered',
        name: 'Numbered List',
        description: 'A list with numbering.',
        icon: NumberedListIcon,
        tooltip: 'Drag/Click to insert Numbered List',
    },
    {
        flavour: 'affine:list',
        type: 'todo',
        name: 'To-do List',
        description: 'Track tasks with a to-do list.',
        icon: CheckBoxIcon,
        tooltip: 'Drag/Click to insert To-do List',
    },
];
const TEXT_ITEMS = [
    {
        flavour: 'affine:paragraph',
        type: 'text',
        name: 'Текст',
        description: 'Начать вводить текст.',
        icon: TextIcon,
        tooltip: 'Перетащите/кликните, чтобы вставить блок текста',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h1',
        name: 'Заголовок 1',
        description: 'Заголовки в самом большом шрифте.',
        icon: Heading1Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 1',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h2',
        name: 'Заголовок 2',
        description: 'Заголовки во 2-м по величине шрифте.',
        icon: Heading2Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 2',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h3',
        name: 'Заголовок 3',
        description: 'Заголовки в 3-м по величине шрифте.',
        icon: Heading3Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 3',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h4',
        name: 'Заголовок 4',
        description: 'Заголовки в 4-м по величине шрифте.',
        icon: Heading4Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 4',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h5',
        name: 'Заголовок 5',
        description: 'Заголовки в 5-м по величине шрифте.',
        icon: Heading5Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 5',
    },
    {
        flavour: 'affine:paragraph',
        type: 'h6',
        name: 'Заголовок 6',
        description: 'Заголовки в 6-м по величине шрифте.',
        icon: Heading6Icon,
        tooltip: 'Перетащите/кликните, чтобы вставить заголовок 6',
    },
    {
        flavour: 'affine:code',
        type: 'code',
        name: 'Блок кода',
        description: 'Захватить блок кода.',
        icon: CodeBlockIcon,
        tooltip: 'Перетащите/кликните, чтобы вставить блок кода',
    },
    {
        flavour: 'affine:paragraph',
        type: 'quote',
        name: 'Цитата',
        description: 'Захватить цитату.',
        icon: QuoteIcon,
        tooltip: 'Перетащите/кликните, чтобы вставить цитату',
    },
    {
        flavour: 'affine:divider',
        type: null,
        name: 'Разделитель',
        description: 'Визуальный разделитель.',
        icon: DividerIcon,
        tooltip: 'Визуальный разделитель',
    },
];
// TODO: add image, bookmark, database blocks
export const NOTE_MENU_ITEMS = TEXT_ITEMS.concat(LIST_ITEMS)
    .filter(item => item.name !== 'Divider')
    .map(item => {
    return {
        icon: item.icon,
        tooltip: item.type !== 'text'
            ? item.tooltip.replace('Drag/Click to insert ', '')
            : 'Text',
        childFlavour: item.flavour,
        childType: item.type,
    };
});
//# sourceMappingURL=note-menu-config.js.map