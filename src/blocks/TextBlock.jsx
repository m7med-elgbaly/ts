// src/blocks/TextBlock.js
import Text from '../ui/Text';
import ColorPicker from '../ui/fields/ColorPicker';

const TextBlock = {
  label: 'Text',
  fields: {
    text: { type: 'text' },
    color: {
      type: 'custom',
      render: ({ name, onChange, value }) => (
        <ColorPicker name={name} onChange={onChange} value={value} />
      ),
    },
    size: {
      type: 'select',
      options: [
        { label: 'Small', value: 'text-sm' },
        { label: 'Medium', value: 'text-base' },
        { label: 'Large', value: 'text-xl' },
        { label: 'Extra Large', value: 'text-2xl' },
      ],
    },
    fontWeight: {
      type: 'select',
      label: 'Font Weight',
      options: [
        { label: 'Thin', value: 'font-thin' },
        { label: 'Light', value: 'font-light' },
        { label: 'Normal', value: 'font-normal' },
        { label: 'Medium', value: 'font-medium' },
        { label: 'Bold', value: 'font-bold' },
        { label: 'Extra Bold', value: 'font-extrabold' },
        { label: 'Black', value: 'font-black' },
      ],
    },
    fontFamily: {
      type: 'select',
      label: 'Font Family',
      options: [
         { label: 'Arial', value: 'Arial, sans-serif' },
        { label: 'Courier New', value: '"Courier New", monospace' },
        { label: 'Georgia', value: 'Georgia, serif' },
        { label: 'Times New Roman', value: '"Times New Roman", serif' },
        { label: 'Verdana', value: 'Verdana, sans-serif' },
      ],
    },
    padding: { 
      type: 'number',
      label: 'Padding (px)',
      defaultValue: 10
    },
    ease: {
      type: 'select',
      label: 'Animation Ease',
      options: [
        { label: 'Ease In', value: 'easeIn' },
        { label: 'Ease Out', value: 'easeOut' },
        { label: 'Ease In Out', value: 'easeInOut' },
        { label: 'Linear', value: 'linear' },
      ],
    },
    as: {
      type: 'select',
      label: 'HTML Tag',
      options: [
        { label: 'Heading 1 (h1)', value: 'h1' },
        { label: 'Heading 2 (h2)', value: 'h2' },
        { label: 'Heading 3 (h3)', value: 'h3' },
        { label: 'Paragraph (p)', value: 'p' },
        { label: 'Span (span)', value: 'span' },
      ],
    },
  },
  fieldGroups: {
    'font-style': {
      title: 'Font Style',
      fields: ['color', 'size', 'fontWeight', 'fontFamily'],
    },
    advanced: {
      title: 'Advanced Settings',
      fields: ['ease', 'as', 'padding'],
    },
  },
  render: ({
    text,
    color = '#000000',
    size = 'text-base',
    fontWeight = 'font-normal',
    fontFamily =  'Arial, sans-serif',
    padding = 10,
    ease = 'linear',
    as = 'h1',
  }) => (
    <Text
      text={text}
      color={color}
      size={size}
      fontWeight={fontWeight}
      fontFamily={fontFamily}
      padding={padding}
      ease={ease}
      as={as}
    />
  ),
};

export default TextBlock;