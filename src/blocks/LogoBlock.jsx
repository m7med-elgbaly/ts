import Logo from "../ui/Logo";

const LogoBlock = {
  label: 'Logo',
  fields: {
    src: { type: 'text', label: 'Image Source' },
    alt: { type: 'text', label: 'Alt Text' },
    width: { type: 'number', label: 'Width', defaultValue: 100 },
    height: { type: 'number', label: 'Height', defaultValue: 100 },
    align: {
      type: 'select',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
      defaultValue: 'left',
    },
  },
  render: ({
    src = '',
    width = 100,
    height = 100,
    align = 'left',
    
  }) => {
    return (
      <Logo
        src={src}
        
        width={width}
        height={height}
        align={align}
        
      />
    );
  },
};

export default LogoBlock;