// src/blocks/CardBlock.js
import Card from '../ui/Card';
import ColorPicker from '../ui/fields/ColorPicker';

const CardBlock = {
  label: 'Card',
   inline: true,
  fields: {
    
    padding: { type: 'number', label: 'Padding' },
    margin: { type: 'number', label: 'Margin' },
    borderRadius: { type: 'number', label: 'Border Radius' },

    backgroundColor: {
      type: 'custom',
      label: 'Background Color',
      render: ({ name, onChange, value }) => (
        <ColorPicker name={name} onChange={onChange} value={value} />
      ),
    },

    borderColor: {
      type: 'custom',
      label: 'Border Color',
      render: ({ name, onChange, value }) => (
        <ColorPicker name={name} onChange={onChange} value={value} />
      ),
    },
    borderWidth: {
      type: 'number',
      label: 'Border Width',
    },
    borderStyle: {
      type: 'select',
      label: 'Border Style',
      options: [
        { label: 'Solid', value: 'solid' },
        { label: 'Dashed', value: 'dashed' },
        { label: 'Dotted', value: 'dotted' },
        { label: 'None', value: 'none' },
      ],
    },

    boxShadow: {
      type: 'select',
      label: 'Shadow',
      options: [
        { label: 'None', value: '' },
        { label: 'Small', value: 'shadow-sm' },
        { label: 'Medium', value: 'shadow-md' },
        { label: 'Large', value: 'shadow-lg' },
        { label: 'Extra Large', value: 'shadow-xl' },
      ],
    },

   content: {
      type: 'slot',
      label: 'Content',
    },
  
    
      
    
  },

  
  

  render: ({
  padding = 20,
  margin = 10,
  borderRadius = 10,
  backgroundColor = '#ffffff',
  borderColor = '#000000',
  borderWidth = 1,
  borderStyle = 'solid',
  boxShadow = '',
  content: Content, 
  colSpan =3,
  rowSpan= 3,
  puck,
},) => {
  return (
    <Card
      padding={padding}
      margin={margin}
      borderRadius={borderRadius}
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      borderWidth={borderWidth}
      borderStyle={borderStyle}
      boxShadow={boxShadow}
      colSpan={colSpan}
      rowSpan={rowSpan}
      puck={puck}
    >
      <Content />
      
    </Card>
  );
  
}

};

export default CardBlock;
