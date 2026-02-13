import React from 'react';

export default function Logo({ src, width, height,align }) {
    return (
        
        <img
            src={src}
            alt="Logo"
            style={{ width, height }}
            
        />
        
    );
}