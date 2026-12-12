import * as React from 'react'
import {cva} from 'class-variance-authority'
import {twMerge} from 'tailwind-merge'
const buttonVariants=cva("inline-flex items-center justify-center rounded-full text-base font-medium transition-transform hover:scale-[1.03] active:scale-95 focus-visible:outline-2 disabled:pointer-events-none")
export function Button({className,...props}:React.ComponentProps<'button'>){
 return <button data-slot="button" className={twMerge(buttonVariants(),className)} {...props}/>
}
