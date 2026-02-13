import {Render} from '@measured/puck';
import {useData} from '../DataContext';

export default function Page({config}) {
    const {data} = useData();

    return (
        <Render config={config} data={data}/>
    );
}
