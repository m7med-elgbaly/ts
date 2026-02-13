import {useEffect} from "react";
import {motion} from "framer-motion";

export default function Text({text, color, size, padding, ease , as, fontWeight,fontFamily }) {
    useEffect(() => {
        console.log(color);
    }, [color,as]);
    
    const MotionTag = motion[as];
    const isInline = ['span', 'p'].includes(as);
    const displayClass = isInline ? 'inline-block' : 'block';

    return (
        <MotionTag
            initial={{opacity: 0, y: 20}}     // Start faded + moved down
            animate={{opacity: 1, y: 0}}       // Animate to visible + in place
            transition={{duration: 0.5, ease: ease}}
            className={`${displayClass} ${size} ${fontWeight} `}
            style={{color, padding: `${padding}px`, fontFamily: fontFamily}}
        >
            {text}
        </MotionTag>
    );
}
