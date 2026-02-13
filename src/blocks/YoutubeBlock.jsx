// src/blocks/YouTubeVideoBlock.js
import YouTubeVideo from '../ui/Youtube';

const YouTubeBlock = {
  label: 'YouTube Video',
  fields: {
    url: {
      type: 'text',
      label: 'YouTube URL',
    },
    aspectRatio: {
      type: 'select',
      label: 'Aspect Ratio',
      defaultValue: '16:9',
      options: [
        { label: '16:9', value: '16:9' },
        { label: '4:3', value: '4:3' },
        { label: '1:1', value: '1:1' },
        { label: '21:9', value: '21:9' },
      ],
    },
    allowFullScreen: {
      type: 'select',
      label: 'Allow Fullscreen',
      defaultValue: true,
        options: [
            { label: 'Yes', value: true },
            { label: 'No', value: false },
        ],
    },
  },

  render: (props) => <YouTubeVideo {...props} />,
};

export default YouTubeBlock;
