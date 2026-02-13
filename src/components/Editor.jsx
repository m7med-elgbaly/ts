import {Puck} from '@measured/puck';
import '@measured/puck/puck.css';
import {useData} from '../DataContext';

export default function Editor({config}) {
    const {data, handleSave} = useData();

    const onPublish = (newData) => {
        handleSave(newData);
    };

    return (
        
        <Puck config={config} data={data} onPublish={onPublish}/>
    );
}
