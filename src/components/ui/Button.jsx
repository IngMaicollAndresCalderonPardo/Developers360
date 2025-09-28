// C:\Users\ingMa\source\repos\dev360-landing\src\components\ui\Button.jsx
import React from 'react';

export default function Button({children, className = '', ...props}){
  return (
    <button
      {...props}
      className={
        'inline-block rounded-xl px-6 py-3 font-semibold shadow-md bg-brandPurple text-white hover:brightness-95 transition ' + className
      }
    >
      {children}
    </button>
  );
}
