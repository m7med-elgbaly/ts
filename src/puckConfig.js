// src/puckConfig.js
import Text from './ui/Text';

const config = {
    components: {
        TextBlock: {
            label: 'Text',
            fields: {
                text: {type: 'text'},
                color: {
                    type: 'select',
                    options: [
                        {label: 'Black', value: 'text-black'},
                        {label: 'Red', value: 'text-red-500'},
                        {label: 'Blue', value: 'text-blue-500'},
                        {label: 'Green', value: 'text-green-500'},
                    ],
                },
                size: {
                    type: 'select',
                    options: [
                        {label: 'Small', value: 'text-sm'},
                        {label: 'Medium', value: 'text-base'},
                        {label: 'Large', value: 'text-xl'},
                        {label: 'Extra Large', value: 'text-2xl'},
                    ],
                },
            },
            render: ({text, color = 'text-black', size = 'text-base'}) => (
                <Text text={text} color={color} size={size}/>
            ),
        },

        // You can keep adding more blocks here...
    },
};

export default config;
