import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Page from './components/Page.jsx';
import Editor from './components/Editor.jsx';
import {useState} from 'react';
import {DataContext} from './DataContext.js';
import TextBlock from './blocks/TextBlock';
import CardBlock from './blocks/CardBlock';
import GridBlock from './blocks/GridBlock.jsx';
import YouTubeBlock from './blocks/YoutubeBlock.jsx';
import NavBarBlock from './blocks/NavBarBlock.jsx';
import LogoBlock from './blocks/LogoBlock.jsx';



function App() {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('puck-data');
        return saved ? JSON.parse(saved) : {};
    });

    const handleSave = (newData) => {
        setData(newData);
        localStorage.setItem('puck-data', JSON.stringify(newData));
    };

    const config = {
        components: {
            TextBlock,
            CardBlock,
            GridBlock,
            YouTubeBlock,
            NavBarBlock,
            LogoBlock,
        },
    };

    return (
        <DataContext.Provider value={{data, handleSave}}>
            <BrowserRouter>
                <Routes>
                    <Route path="/editor" element={<Editor config={config}/>}/>
                    <Route path="/" element={<Page config={config}/>}/>
                </Routes>
            </BrowserRouter>
        </DataContext.Provider>
    );
}

export default App;
