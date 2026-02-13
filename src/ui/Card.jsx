import {useEffect} from "react";
import { motion } from 'framer-motion';
import { createStyles } from '../ui/style/DefaultStyle';
export default function Card(props){
 const{ 
  children, 
  
  colSpan ,
  
  rowSpan,
  puck,
  ...customStyles
   } = props;
 const styles = createStyles(customStyles);
     useEffect(() => {
        
    }, [styles.backgroundColor,styles.borderColor]);
    
  return (
    
    <motion.div
      ref={puck?.dragRef}
      className={`rounded ${styles.boxShadow}`}
      style={{
         
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
        padding: styles.padding,
        margin: styles.margin,
        backgroundColor: styles.backgroundColor,
        borderRadius: styles.borderRadius,
        border: `${styles.borderWidth}px ${styles.borderStyle} ${styles.borderColor}`,
      }}
    >
      {children}
    </motion.div>
  );
}
