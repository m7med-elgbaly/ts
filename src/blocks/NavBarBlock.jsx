import NavBar from "../ui/NavBar"; // إذا كان اسم الملف "NavBar.jsx"




const NavBarBlock = {
    label: 'NavBar',
    fields: {
         isSticky: {
            type: "select", // بدل "boolean"
            label: "Sticky Navbar",
            options: [
                { label: "Yes", value: true },
                { label: "No", value: false },
      ],
            defaultValue: true,
    },
        backgroundColor: {
            type: 'text',
            label: 'Background Color',
            defaultValue: '#ffffff',
        },
        content: {
            type: 'slot',
            label: 'Content',
        },
    },
    render: ({
        isSticky = true,
        backgroundColor = '#ffffff',
        content: Content,
    }) => {
        return (
            <NavBar isSticky={isSticky} backgroundColor={backgroundColor}>
                <Content style={{ display: 'flex', alignItems: 'center'}} />
            </NavBar>
        );
    }


}


export default NavBarBlock;